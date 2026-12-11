/**
 * Validates the agent's answer. The model output is untrusted input:
 *  - the schema is enforced here even though the API also constrains it;
 *  - any service id not in the candidate list (or the primary itself) is
 *    dropped - the agent can never introduce a service by free text;
 *  - strings are length-capped to the column sizes.
 */
var ChgImpResponseValidator = Class.create();

ChgImpResponseValidator.CLASSIFICATIONS = ['isolated', 'cross_impact', 'insufficient_detail'];
ChgImpResponseValidator.CONFIDENCES = ['high', 'medium', 'low'];
ChgImpResponseValidator.DEP_TYPES = ['data', 'interface', 'shared_component', 'process'];

ChgImpResponseValidator.prototype = {
    initialize: function () {},

    /**
     * @param {string} text  raw model text
     * @param {object} candidateIds  map id -> true
     * @param {string} primaryId
     * @returns {{ok: boolean, error?: string, value?: object, dropped: Array}}
     */
    validate: function (text, candidateIds, primaryId) {
        var dropped = [];
        var obj;
        try {
            obj = JSON.parse(this._stripFences(text));
        } catch (e) {
            return { ok: false, error: 'Response is not valid JSON', dropped: dropped };
        }
        if (!obj || typeof obj !== 'object') return { ok: false, error: 'Response is not an object', dropped: dropped };

        if (ChgImpResponseValidator.CLASSIFICATIONS.indexOf(obj.classification) === -1)
            return { ok: false, error: 'Invalid classification: ' + obj.classification, dropped: dropped };
        if (ChgImpResponseValidator.CONFIDENCES.indexOf(obj.confidence) === -1)
            return { ok: false, error: 'Invalid confidence: ' + obj.confidence, dropped: dropped };
        if (typeof obj.rationale !== 'string' || !obj.rationale.trim())
            return { ok: false, error: 'Missing rationale', dropped: dropped };

        var flags = Array.isArray(obj.plan_flags) ? obj.plan_flags : [];
        flags = flags
            .filter(function (f) {
                return typeof f === 'string' && f.trim();
            })
            .map(function (f) {
                return ChgImpConfig.truncate(f.trim(), 200);
            });

        var seen = {};
        var services = [];
        var list = Array.isArray(obj.impacted_services) ? obj.impacted_services : [];
        for (var i = 0; i < list.length; i++) {
            var s = list[i] || {};
            var id = String(s.id || '');
            if (!candidateIds[id] || id === primaryId || seen[id]) {
                dropped.push(id || '(empty)');
                continue;
            }
            seen[id] = true;
            services.push({
                id: id,
                dependency_type:
                    ChgImpResponseValidator.DEP_TYPES.indexOf(s.dependency_type) > -1 ? s.dependency_type : 'interface',
                evidence: ChgImpConfig.truncate(String(s.evidence || ''), 1000),
            });
        }

        var inferredPrimary = String(obj.primary_service_id || '');
        if (inferredPrimary && !candidateIds[inferredPrimary]) {
            dropped.push(inferredPrimary);
            inferredPrimary = '';
        }

        return {
            ok: true,
            dropped: dropped,
            value: {
                classification: obj.classification,
                confidence: obj.confidence,
                rationale: ChgImpConfig.truncate(obj.rationale, 4000),
                plan_flags: flags,
                submitter_answer_contradicted: obj.submitter_answer_contradicted === true,
                primary_service_id: inferredPrimary,
                impacted_services: services,
            },
        };
    },

    _stripFences: function (text) {
        var t = String(text || '').trim();
        var m = t.match(/^```(?:json)?\s*([\s\S]*?)\s*```$/);
        return m ? m[1] : t;
    },

    type: 'ChgImpResponseValidator',
};
