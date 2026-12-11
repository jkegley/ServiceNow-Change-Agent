/**
 * Candidate service catalog: the only services the agent may suggest.
 * Built nightly into a cached JSON record instead of querying on every run.
 * Scope it with x_312586_chgimp.catalog.service_query (encoded query on
 * cmdb_ci_service) - in production, operational application services only.
 */
var ChgImpCatalog = Class.create();
ChgImpCatalog.NAME = 'default';

ChgImpCatalog.prototype = {
    initialize: function () {},

    /** Rebuild the cache. Returns a summary string for job logs. */
    build: function () {
        var query = ChgImpConfig.get('catalog.service_query', 'operational_status=1');
        var max = ChgImpConfig.getInt('catalog.max_services', 300);

        var svc = new GlideRecord('cmdb_ci_service');
        if (query) svc.addEncodedQuery(query);
        svc.orderBy('name');
        svc.setLimit(max + 1);
        svc.query();

        var list = [];
        var truncated = false;
        while (svc.next()) {
            if (list.length >= max) {
                truncated = true;
                break;
            }
            var desc = svc.getValue('short_description') || svc.getValue('comments') || '';
            list.push({
                id: svc.getUniqueValue(),
                name: svc.getValue('name'),
                description: ChgImpConfig.truncate(String(desc).split('\n')[0], 160),
                support_group: svc.support_group.getDisplayValue() || '',
            });
        }

        var cat = new GlideRecord(ChgImpConfig.T_CATALOG);
        cat.addQuery('name', ChgImpCatalog.NAME);
        cat.query();
        var exists = cat.next();
        if (!exists) {
            cat.initialize();
            cat.setValue('name', ChgImpCatalog.NAME);
        }
        cat.setValue('built_on', new GlideDateTime());
        cat.setValue('service_count', list.length);
        cat.setValue('query_used', query);
        cat.setValue(
            'truncated',
            truncated
                ? 'Limited to ' + max + ' services. Narrow catalog.service_query (shared infrastructure or business unit).'
                : ''
        );
        cat.setValue('payload', JSON.stringify(list));
        if (exists) cat.update();
        else cat.insert();

        if (truncated)
            gs.warn('[ChgImp] Candidate catalog truncated at ' + max + ' services; narrow catalog.service_query.');
        return 'Candidate catalog built: ' + list.length + ' services' + (truncated ? ' (truncated)' : '');
    },

    /** Cached list; rebuilds synchronously when missing or older than max age. */
    getCandidates: function () {
        var cat = new GlideRecord(ChgImpConfig.T_CATALOG);
        cat.addQuery('name', ChgImpCatalog.NAME);
        cat.query();
        var fresh = false;
        if (cat.next()) {
            var built = new GlideDateTime(cat.getValue('built_on'));
            var ageHours = (new GlideDateTime().getNumericValue() - built.getNumericValue()) / 3600000;
            fresh = ageHours < ChgImpConfig.getInt('catalog.max_age_hours', 36);
        }
        if (!fresh) {
            this.build();
            cat = new GlideRecord(ChgImpConfig.T_CATALOG);
            cat.addQuery('name', ChgImpCatalog.NAME);
            cat.query();
            cat.next();
        }
        try {
            return JSON.parse(cat.getValue('payload') || '[]');
        } catch (e) {
            gs.error('[ChgImp] Candidate catalog payload is not valid JSON: ' + e);
            return [];
        }
    },

    type: 'ChgImpCatalog',
};
