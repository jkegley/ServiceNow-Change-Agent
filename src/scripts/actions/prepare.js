(function execute(inputs, outputs) {
    var r = new x_312586_chgimp.ChgImpEngine().prepare(String(inputs.assessment_id));
    outputs.needs_llm = r.needs_llm ? true : false;
    outputs.payload = r.payload;
    outputs.system_prompt = r.system_prompt;
    outputs.message = r.message;
})(inputs, outputs);
