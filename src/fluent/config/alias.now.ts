import '@servicenow/sdk/global'
import { Alias, AliasTemplate } from '@servicenow/sdk/core'

// Endpoint and API key live only in the connection/credential records behind
// this alias. Configure it on the instance after install (README).
const llmTemplate = AliasTemplate({
    $id: Now.ID['llm-alias-template'],
    name: 'Change Impact Agent - LLM Template',
    dynamicDataSchema: {
        connectionFields: [
            {
                name: 'connection.connection_url',
                label: 'API base URL',
                type: 'text',
                mandatory: true,
                hint: 'For Anthropic: https://api.anthropic.com',
            },
        ],
        credentialFields: [{ name: 'credential.api_key', label: 'API key', type: 'text', mandatory: true }],
    },
    defaultDataTemplate: {
        connection: {
            table: 'http_connection',
            name: 'Change Impact Agent - LLM Connection',
            connectionUrl: 'https://api.anthropic.com',
        },
        credential: { table: 'api_key_credentials', name: 'Change Impact Agent - LLM Key' },
    },
})

export const llmAlias = Alias({
    $id: Now.ID['llm-alias'],
    name: 'Change Impact Agent - LLM',
    type: 'connection',
    connectionType: 'httpConnection',
    configurationTemplate: llmTemplate,
    description: 'LLM endpoint and API key for the Assess Change Impact action. Approved endpoint only.',
})
