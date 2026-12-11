(function execute(inputs, outputs) {
    outputs.message = new x_312586_chgimp.ChgImpEngine().apply(String(inputs.assessment_id), {
        ok: String(inputs.ok) === 'true',
        response: String(inputs.response || ''),
        raw: String(inputs.raw || ''),
        model: String(inputs.model || ''),
        provider: String(inputs.provider || ''),
        error: String(inputs.error || ''),
        duration_ms: parseInt(inputs.duration_ms, 10) || 0,
    });
})(inputs, outputs);
