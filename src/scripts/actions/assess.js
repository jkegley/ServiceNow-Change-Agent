(function execute(inputs, outputs) {
    // The only place the LLM is called. Swap the provider here (or by property),
    // never in the flow.
    var r = new x_312586_chgimp.ChgImpLLMProvider().invoke(String(inputs.system_prompt), String(inputs.payload));
    outputs.ok = r.ok ? true : false;
    outputs.response = r.response || '';
    outputs.raw = r.raw || '';
    outputs.model = r.model || '';
    outputs.provider = r.provider || '';
    outputs.error = r.error || '';
    outputs.duration_ms = r.duration_ms || 0;
})(inputs, outputs);
