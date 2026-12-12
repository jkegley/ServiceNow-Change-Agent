import '@servicenow/sdk/global'

declare global {
    namespace Now {
        namespace Internal {
            interface Keys extends KeysRegistry {
                explicit: {
                    'acl-assessment-approver-read': {
                        table: 'sys_security_acl'
                        id: '1262db3b1c7b49a1b1e245f581c129e2'
                    }
                    'acl-assessment-create': {
                        table: 'sys_security_acl'
                        id: '21e98a81bf0644e886f964b5a8468ff7'
                    }
                    'acl-assessment-delete': {
                        table: 'sys_security_acl'
                        id: 'bfc65928655f44499e71da7404e013b6'
                    }
                    'acl-assessment-payload-read': {
                        table: 'sys_security_acl'
                        id: 'f27dd61cb60c4737b9c769bb7543e3e6'
                    }
                    'acl-assessment-raw-read': {
                        table: 'sys_security_acl'
                        id: '7bccf665d0fc488bae25029e79a3a1b1'
                    }
                    'acl-assessment-read': {
                        table: 'sys_security_acl'
                        id: '663cd8a3dccd490c8799acd65b693d8e'
                    }
                    'acl-assessment-write': {
                        table: 'sys_security_acl'
                        id: 'b0cabf4a42b84c25817767d3a07660ff'
                    }
                    'acl-candidate-create': {
                        table: 'sys_security_acl'
                        id: 'f30613cc17284022ac9e3c60d93c64e4'
                    }
                    'acl-candidate-delete': {
                        table: 'sys_security_acl'
                        id: '258b4406d5884b76b511c93b8b0dff14'
                    }
                    'acl-candidate-read': {
                        table: 'sys_security_acl'
                        id: '95a6e30f04f84754aeee03769241b558'
                    }
                    'acl-candidate-write': {
                        table: 'sys_security_acl'
                        id: 'c5586d233e72480dbd1e37c2e8420895'
                    }
                    'acl-catalog-create': {
                        table: 'sys_security_acl'
                        id: '816ff4e5d17c4570ad2426414f56d1b3'
                    }
                    'acl-catalog-delete': {
                        table: 'sys_security_acl'
                        id: 'b032ef43a0244d5c9848366184cb356e'
                    }
                    'acl-catalog-read': {
                        table: 'sys_security_acl'
                        id: '0d6d0be145fe46cfb9d461deeb19c5a6'
                    }
                    'acl-catalog-write': {
                        table: 'sys_security_acl'
                        id: 'e34d4550ff1043188d5dbe164ed2a7f3'
                    }
                    'acl-prompt-create': {
                        table: 'sys_security_acl'
                        id: 'a3916cb42a754e80b3f9cee2d02307de'
                    }
                    'acl-prompt-delete': {
                        table: 'sys_security_acl'
                        id: 'f81bd3b284e04f88a41347e0cb78f356'
                    }
                    'acl-prompt-read': {
                        table: 'sys_security_acl'
                        id: '40bae7a7f4d54d5596ed7aa53e80cfb0'
                    }
                    'acl-prompt-write': {
                        table: 'sys_security_acl'
                        id: 'bfae587140ae486db7e1396a93e5494b'
                    }
                    'acl-suggestion-create': {
                        table: 'sys_security_acl'
                        id: 'd8a8168da7d9413bbe7b8f8243b79dc9'
                    }
                    'acl-suggestion-delete': {
                        table: 'sys_security_acl'
                        id: '496d66c432e847c79c4ad5a0b3b45213'
                    }
                    'acl-suggestion-read': {
                        table: 'sys_security_acl'
                        id: '53b0025098fc4008a627efb16b4e4413'
                    }
                    'acl-suggestion-write': {
                        table: 'sys_security_acl'
                        id: 'fc3a1cd2f5c14a47abd5b265b8bed371'
                    }
                    'action-apply': {
                        table: 'sys_hub_action_type_definition'
                        id: '3e5b495bbd424c0294826f3f8d01c811'
                    }
                    'action-apply-script': {
                        table: 'sys_hub_step_instance'
                        id: '573d354ea45f4ed696fe7ec5cbb8b403'
                    }
                    'action-assess': {
                        table: 'sys_hub_action_type_definition'
                        id: '2f8432eaa8fe451e860e724ce1d59d35'
                    }
                    'action-assess-script': {
                        table: 'sys_hub_step_instance'
                        id: 'c2134cc10b44413b98b066a3da0db561'
                    }
                    'action-prepare': {
                        table: 'sys_hub_action_type_definition'
                        id: 'e0d552516fbf430288bd60dee4854f2a'
                    }
                    'action-prepare-script': {
                        table: 'sys_hub_step_instance'
                        id: '7273dc7f3e4849ba9d68b2504cd6dd6a'
                    }
                    'ann-candidate-help': {
                        table: 'sys_ui_annotation'
                        id: 'b2be706abe1d41b887901bc502f5cf98'
                    }
                    'ann-suggestion-help': {
                        table: 'sys_ui_annotation'
                        id: 'f7af0f89702d4bb7903a08aad2dc6abd'
                    }
                    bom_json: {
                        table: 'sys_module'
                        id: '311c1e84acd84269bcfc1453cdd3c800'
                    }
                    'br-gate-authorize': {
                        table: 'sys_script'
                        id: '1582eec7f5054fd8a1394711f73c0b1f'
                    }
                    'br-gate-scheduled': {
                        table: 'sys_script'
                        id: 'd25516d6de094f75b1642e5e01190740'
                    }
                    'br-group-approval-decided': {
                        table: 'sys_script'
                        id: '0950bbde6cab4e8f8c742d20e1b3c164'
                    }
                    'br-impact-approver-decided': {
                        table: 'sys_script'
                        id: '322622ac48bd4a28814cdceac8b14ffb'
                    }
                    'br-queue-on-assess': {
                        table: 'sys_script'
                        id: '7a9ba213fec34265bc9b282a5255a8fd'
                    }
                    'br-request-approvals': {
                        table: 'sys_script'
                        id: '56573f3805a74bf4811695f694046627'
                    }
                    'br-requeue-on-ci': {
                        table: 'sys_script'
                        id: '9ffd63f823a640a08865968b1ea593c9'
                    }
                    'br-requeue-on-edit': {
                        table: 'sys_script'
                        id: 'c959cf7582344061ab252b6ccbe112c1'
                    }
                    'br-require-cross-team': {
                        table: 'sys_script'
                        id: '95022a77b1194221b6ae66ae9f2f2469'
                    }
                    'br-suggestion-after-decision': {
                        table: 'sys_script'
                        id: '352c5553c14f4cff863cf28a694bfc21'
                    }
                    'br-suggestion-decision': {
                        table: 'sys_script'
                        id: 'aac657f7e3c9491a9f6031cd5abd115c'
                    }
                    'br-withdraw-impact-approvals': {
                        table: 'sys_script'
                        id: 'c7125d9af7d14b7694ccffa96636e6d9'
                    }
                    'event-assess': {
                        table: 'sysevent_register'
                        id: '3a3b0254f7ae4bc19d8a10e91d0fbbb6'
                    }
                    'event-impact-approval': {
                        table: 'sysevent_register'
                        id: '3be88a81edbe4c56bc4466cbe03a7510'
                    }
                    'event-rel-digest': {
                        table: 'sysevent_register'
                        id: '343e3638b10946f194bd7f63a94a432f'
                    }
                    'flow-assess': {
                        table: 'sys_hub_flow'
                        id: '48f36d7937684549a2390284b034bbd8'
                        deleted: true
                    }
                    'flow-assess-apply': {
                        table: 'sys_hub_action_instance_v2'
                        id: '21ba5c72a38443cab5a818debf9a9b84'
                        deleted: true
                    }
                    'flow-assess-if-llm': {
                        table: 'sys_hub_flow_logic_instance_v2'
                        id: '03157885ed584d80bbf5fca49b4fe576'
                        deleted: true
                    }
                    'flow-assess-llm': {
                        table: 'sys_hub_action_instance_v2'
                        id: 'cbcac31531d443f68449a1af5b5c403c'
                        deleted: true
                    }
                    'flow-assess-prepare': {
                        table: 'sys_hub_action_instance_v2'
                        id: '411c7d8086344b2fa001a8f92613aac3'
                        deleted: true
                    }
                    'flow-assess-trigger': {
                        table: 'sys_hub_trigger_instance_v2'
                        id: '878db9b37c074ae9b253d1f82d325977'
                        deleted: true
                    }
                    'job-build-catalog': {
                        table: 'sysauto_script'
                        id: '66bc842b59214a66911eef24466eefb7'
                    }
                    'job-rel-digest': {
                        table: 'sysauto_script'
                        id: '43af3608d0fb4692b63333c26560a173'
                    }
                    'job-sweep-queue': {
                        table: 'sysauto_script'
                        id: 'b920bb3dccbf47599b779e1f5b36c10a'
                    }
                    'llm-alias': {
                        table: 'sys_alias'
                        id: '581f2374d3b44ffd98389992457737e9'
                    }
                    'llm-alias-template': {
                        table: 'sys_alias_templates'
                        id: 'bdea0a16b29b4ec4bbf64db1b9743ffe'
                    }
                    menu: {
                        table: 'sys_app_application'
                        id: 'd81cddb8141d4d86a78d061493cd4e67'
                    }
                    'mod-admin-sep': {
                        table: 'sys_app_module'
                        id: '06a81f45a1974d06829fe762d85748cf'
                    }
                    'mod-all-candidates': {
                        table: 'sys_app_module'
                        id: '22d5e45e581d48cda2bd813a43d1f6fb'
                    }
                    'mod-all-suggestions': {
                        table: 'sys_app_module'
                        id: 'd97cb228db7249299542c741da7084f1'
                    }
                    'mod-assessments': {
                        table: 'sys_app_module'
                        id: 'f0d4b32da050481c98922987e13d3b43'
                    }
                    'mod-catalog': {
                        table: 'sys_app_module'
                        id: '1b56b07c9ddb4387b4659c15443bfc85'
                    }
                    'mod-my-suggestions': {
                        table: 'sys_app_module'
                        id: 'e419c5ab016146dcb961d2e18c5a8956'
                    }
                    'mod-my-validations': {
                        table: 'sys_app_module'
                        id: '22fcc88ea59c4696b86faa71337e4660'
                    }
                    'mod-prompts': {
                        table: 'sys_app_module'
                        id: '3b4c68fa361b483e9a90102388efe33a'
                    }
                    'mod-properties': {
                        table: 'sys_app_module'
                        id: '9d6ecff1bd4a401d91f652be176ecf5c'
                    }
                    'notif-impact-approval': {
                        table: 'sysevent_email_action'
                        id: '35b58e3eb4ed43bd8210f17df791da12'
                    }
                    'notif-rel-digest': {
                        table: 'sysevent_email_action'
                        id: 'd039af8123e64210bb6abd31af067043'
                    }
                    package_json: {
                        table: 'sys_module'
                        id: 'fbeae9e9e274445f8cf6f042ad0dffbf'
                    }
                    'prompt-v1': {
                        table: 'x_312586_chgimp_prompt'
                        id: '76f3f04d6437488d96006273e9613bf2'
                    }
                    'prop-catalog.max_age_hours': {
                        table: 'sys_properties'
                        id: 'e34373c6671d49298d008bc5485ad857'
                    }
                    'prop-catalog.max_services': {
                        table: 'sys_properties'
                        id: 'bda5536237c448bfb2036ae04d5eee30'
                    }
                    'prop-catalog.service_query': {
                        table: 'sys_properties'
                        id: 'dc037a642a404d7eaa6b5a7acbdcc60f'
                    }
                    'prop-dependency_rel_types': {
                        table: 'sys_properties'
                        id: '92e9e859da6346de93393acc541c190b'
                    }
                    'prop-gate.bypass_role': {
                        table: 'sys_properties'
                        id: '8fad7c0c175c4efc9e6dbd18d33ae526'
                    }
                    'prop-ire.source': {
                        table: 'sys_properties'
                        id: 'ccf8727568184490b6df611984746fa5'
                    }
                    'prop-llm.alias_name': {
                        table: 'sys_properties'
                        id: 'fce7bcda0e734176b8107b708edf1c0f'
                    }
                    'prop-llm.api_version': {
                        table: 'sys_properties'
                        id: '59a49681da24465996d65cf8f70979ca'
                    }
                    'prop-llm.effort': {
                        table: 'sys_properties'
                        id: '1cde7e0ccae949d5a2193619382628bc'
                    }
                    'prop-llm.max_tokens': {
                        table: 'sys_properties'
                        id: '66f04ab398e24862a5879ddc7fc897e8'
                    }
                    'prop-llm.model': {
                        table: 'sys_properties'
                        id: '9e7d0aff5a374af88b997a4f597280ac'
                    }
                    'prop-llm.provider': {
                        table: 'sys_properties'
                        id: 'b9b380fa686240919a03ef0318e12b96'
                    }
                    'prop-llm.refusal_fallback': {
                        table: 'sys_properties'
                        id: 'cdf345f071424d45a1f8af4d8e989a71'
                    }
                    'prop-llm.retries': {
                        table: 'sys_properties'
                        id: 'f06415484c9a497f9ee79f30c587f1e1'
                    }
                    'prop-llm.timeout_seconds': {
                        table: 'sys_properties'
                        id: '25181e61260941368f2cb63791406897'
                    }
                    'prop-phase': {
                        table: 'sys_properties'
                        id: '513f6033dbe8454a9d5f0e2be849ff9d'
                    }
                    'prop-queue.sweep_minutes': {
                        table: 'sys_properties'
                        id: '0e003cf32c244cfd95a1886818359444'
                    }
                    'prop-tag_service_classes': {
                        table: 'sys_properties'
                        id: '45ae31ae15534d4eaba07ac93225a0ed'
                    }
                    'rl-assessment': {
                        table: 'sys_ui_related_list'
                        id: '2b9468498d224809b2fe806ed0da6461'
                    }
                    'rl-assessment-suggestions': {
                        table: 'sys_ui_related_list_entry'
                        id: 'ddf2558e36354cb788ee85c90075a6f0'
                    }
                    'rl-change-assessments': {
                        table: 'sys_ui_related_list_entry'
                        id: 'c440c3e5936c45719da76cf4e952af6c'
                    }
                    'rl-change-impact-approvals': {
                        table: 'sys_ui_related_list_entry'
                        id: 'd3770d987ff8424cbfdc622732974a75'
                    }
                    'rl-change-suggestions': {
                        table: 'sys_ui_related_list_entry'
                        id: 'dbdbf8d3add84898942b325647e2af53'
                    }
                    'sa-run-assessment': {
                        table: 'sysevent_script_action'
                        id: 'cf57d28a91af4691bdf230408d09f8ea'
                    }
                    'si-ChgImpApprovals': {
                        table: 'sys_script_include'
                        id: '4ef233b42bfe4051953e1b7ab120e180'
                    }
                    'si-ChgImpCatalog': {
                        table: 'sys_script_include'
                        id: '6082af7f21d540c580b70213108eff7d'
                    }
                    'si-ChgImpConfig': {
                        table: 'sys_script_include'
                        id: '2eadbef2caa14c83b5d22885934f22cb'
                    }
                    'si-ChgImpEngine': {
                        table: 'sys_script_include'
                        id: '889c157be978411b865ad2d16f5b5b4c'
                    }
                    'si-ChgImpGates': {
                        table: 'sys_script_include'
                        id: '4ff0357f0f264f9ab659941a2d6de4d8'
                    }
                    'si-ChgImpLLMProvider': {
                        table: 'sys_script_include'
                        id: '815200c21c6f468598422bdd70f75de8'
                    }
                    'si-ChgImpRelationships': {
                        table: 'sys_script_include'
                        id: '4973630ac78b4561939094bc8d67074a'
                    }
                    'si-ChgImpResponseValidator': {
                        table: 'sys_script_include'
                        id: 'cad207dc79784f58960e2e20e7186f47'
                    }
                    'si-ChgImpServiceResolver': {
                        table: 'sys_script_include'
                        id: '2e75785199e94458838a57237cb3ae6d'
                    }
                    'tc-cross-team-answered': {
                        table: 'sttrm_transition_condition'
                        id: 'b8fd22f4f88c42c7b3f024148553186e'
                    }
                    'tc-impact-approved': {
                        table: 'sttrm_transition_condition'
                        id: '63b0577629f441ea9c6606761769b646'
                    }
                    'tc-impact-decided': {
                        table: 'sttrm_transition_condition'
                        id: '08fecbff272d46f3bb43750feaee152f'
                    }
                    'ua-confirm': {
                        table: 'sys_ui_action'
                        id: 'fef63a0f597e4d25ad2d6395f2d3dac7'
                    }
                    'ua-dismiss': {
                        table: 'sys_ui_action'
                        id: 'bc92fb6d03454881a8c261ddaf5f5323'
                    }
                    'ua-reassess': {
                        table: 'sys_ui_action'
                        id: '7618269ac55b44779ba1f6010a6743d1'
                    }
                    'ua-reject-rel': {
                        table: 'sys_ui_action'
                        id: '9b8ddc3e67fe4b3eac17102d62c8d145'
                    }
                    'ua-validate-rel': {
                        table: 'sys_ui_action'
                        id: '9993f9d205784b708c3d50a72c39d09c'
                    }
                }
                composite: [
                    {
                        table: 'sys_ui_element'
                        id: '00c45796138d44e1b7bcc43029631d99'
                        key: {
                            sys_ui_section: {
                                id: 'aea14af1909f4230bada6ee830ded411'
                                key: {
                                    name: 'x_312586_chgimp_prompt'
                                    caption: 'Prompt'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.end_split'
                            position: '4'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '00dbd452b8fa43f6a4bbf98bb61e748f'
                        key: {
                            name: 'x_312586_chgimp_svc_catalog'
                            element: 'query_used'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '03f0f7a464ec4669b15de20e4c7161a5'
                        key: {
                            sys_ui_section: {
                                id: '0769af5da1c7448abac64c78b9d79fac'
                                key: {
                                    name: 'x_312586_chgimp_suggestion'
                                    caption: 'Impact suggestion'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'support_group'
                            position: '4'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '03fd7d299caf43118e0434d1abbb763d'
                        key: {
                            name: 'x_312586_chgimp_svc_catalog'
                            element: 'payload'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '043e8d6eb76a4a22a69d72f1af60b184'
                        key: {
                            sys_security_acl: 'b032ef43a0244d5c9848366184cb356e'
                            sys_user_role: {
                                id: 'e1b8ae4ff07644ce80c948845a6b4e38'
                                key: {
                                    name: 'x_312586_chgimp.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_hub_step_ext_input'
                        id: '0467c12097f24e47a52c003ea8bb4395'
                        key: {
                            model: '573d354ea45f4ed696fe7ec5cbb8b403'
                            element: 'ok'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '055ef72622c54c1c895d959bb7932f0a'
                        key: {
                            name: 'x_312586_chgimp_rel_candidate'
                            element: 'last_confirmed'
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: '058575acc81c4b57a836174fa4788f2d'
                        key: {
                            id: 'c2134cc10b44413b98b066a3da0db561'
                            table: 'var__m_sys_hub_step_ext_input_c2134cc10b44413b98b066a3da0db561'
                            field: 'payload'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '0658b682a98d4b46a6b9576ac8fbc712'
                        key: {
                            name: 'x_312586_chgimp_assessment'
                            element: 'rationale'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '067470988db94a57aeb933fd545c45e3'
                        key: {
                            sys_ui_section: {
                                id: 'df065a387c544502b74044cd3426814c'
                                key: {
                                    name: 'x_312586_chgimp_assessment'
                                    caption: 'Audit'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'raw_response'
                            position: '9'
                        }
                    },
                    {
                        table: 'sys_ui_form_section'
                        id: '06c395f8350145c989e430af1ecb3fb3'
                        key: {
                            sys_ui_form: {
                                id: '44ea6cc19b0a4c2384017df5cc1021fa'
                                key: {
                                    name: 'x_312586_chgimp_svc_catalog'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            sys_ui_section: {
                                id: '27d432fc38ce452099972e88a2f39dea'
                                key: {
                                    name: 'x_312586_chgimp_svc_catalog'
                                    caption: 'Candidate service catalog'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_section'
                        id: '0769af5da1c7448abac64c78b9d79fac'
                        key: {
                            name: 'x_312586_chgimp_suggestion'
                            caption: 'Impact suggestion'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '07715388bdd749b6aa79e106aa58b131'
                        key: {
                            name: 'var__m_sys_hub_action_input_2f8432eaa8fe451e860e724ce1d59d35'
                            element: 'payload'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '07d83bea0b6d401fa67af60666140d44'
                        key: {
                            name: 'x_312586_chgimp_svc_catalog'
                            element: 'payload'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '0818f702677c45c9b9892cc62da26dcd'
                        key: {
                            name: 'sysapproval_approver'
                            element: 'x_312586_chgimp_services'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '0875c27aece141f1ae7ddf7d6e9f2b9d'
                        key: {
                            sys_security_acl: '95a6e30f04f84754aeee03769241b558'
                            sys_user_role: {
                                id: 'c7ea9b4f445848cab71d0e23ecabb308'
                                key: {
                                    name: 'x_312586_chgimp.user'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '08f053b9fcc64949afdd781cb4898243'
                        key: {
                            name: 'x_312586_chgimp_suggestion'
                            element: 'dismiss_reason'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '0abe8603d09845dd820785fa14c9f1f9'
                        key: {
                            name: 'var__m_sys_hub_action_input_2f8432eaa8fe451e860e724ce1d59d35'
                            element: 'system_prompt'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_form'
                        id: '0b845a27e08d4ba2b0f0d7e43787459b'
                        key: {
                            name: 'x_312586_chgimp_rel_candidate'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '0d0f63acf7e54a6b96cb3520c965e55d'
                        key: {
                            name: 'x_312586_chgimp_assessment'
                            element: 'primary_service_source'
                            value: 'aws_tag'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_user_role_contains'
                        id: '0d5bed94eddb4b9293cc4cfcf6f9a024'
                        key: {
                            role: {
                                id: 'e1b8ae4ff07644ce80c948845a6b4e38'
                                key: {
                                    name: 'x_312586_chgimp.admin'
                                }
                            }
                            contains: {
                                id: 'c7ea9b4f445848cab71d0e23ecabb308'
                                key: {
                                    name: 'x_312586_chgimp.user'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '0e0a8f6d8ff44e23adc03c08b88eaa85'
                        key: {
                            name: 'x_312586_chgimp_assessment'
                            element: 'state'
                            value: 'error'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '0e77d391ba4e4cbc941463fb4990f433'
                        key: {
                            name: 'var__m_sys_hub_action_output_e0d552516fbf430288bd60dee4854f2a'
                            element: 'needs_llm'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '0e8a3ec6aac04b70b20ffefbd6ce2056'
                        key: {
                            sys_ui_section: {
                                id: '6c0f7924ada448caa442a238cd925788'
                                key: {
                                    name: 'x_312586_chgimp_assessment'
                                    caption: 'Assessment'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'plan_flags'
                            position: '16'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '0f1e09e239a14fa89755f7fbd9a24a69'
                        key: {
                            name: 'x_312586_chgimp_assessment'
                            element: 'confidence'
                            value: 'medium'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '0fd07b28fd104a1d887a561afb0f71e8'
                        key: {
                            sys_ui_section: {
                                id: '216eb0893efd47a4acaf3ecfb2daf867'
                                key: {
                                    name: 'x_312586_chgimp_rel_candidate'
                                    caption: 'Relationship to validate'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'occurrences'
                            position: '5'
                        }
                    },
                    {
                        table: 'sys_hub_action_output'
                        id: '0fd29b1566394c35a702439d72453246'
                        key: {
                            model: '2f8432eaa8fe451e860e724ce1d59d35'
                            element: 'provider'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '1069f250428641b194944fa14a56fe6a'
                        key: {
                            name: 'x_312586_chgimp_assessment'
                            element: 'primary_service_source'
                            value: 'affected_ci'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: '13156e97749e4a3e87b112581409ad29'
                        key: {
                            id: '573d354ea45f4ed696fe7ec5cbb8b403'
                            table: 'var__m_sys_hub_step_ext_input_573d354ea45f4ed696fe7ec5cbb8b403'
                            field: 'ok'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '135e410b3bb34a5a8ce876a2e6050130'
                        key: {
                            name: 'var__m_sys_hub_action_output_e0d552516fbf430288bd60dee4854f2a'
                            element: 'message'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '13d94f32326e4306b2b45e5ec7ef4d87'
                        key: {
                            name: 'x_312586_chgimp_rel_candidate'
                            element: 'occurrences'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '14313742eb304f63802ed000c0447c5c'
                        key: {
                            name: 'change_request'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '1456128f740240ed9755297cb5087948'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: '216eb0893efd47a4acaf3ecfb2daf867'
                                key: {
                                    name: 'x_312586_chgimp_rel_candidate'
                                    caption: 'Relationship to validate'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'decision_note'
                            position: '15'
                        }
                    },
                    {
                        table: 'sys_ui_form_section'
                        id: '150db33d9ff34afe895ae44ed5140a4a'
                        key: {
                            sys_ui_form: {
                                id: '364f9ef469bd40469bee302fab6ce0c8'
                                key: {
                                    name: 'x_312586_chgimp_prompt'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            sys_ui_section: {
                                id: 'aea14af1909f4230bada6ee830ded411'
                                key: {
                                    name: 'x_312586_chgimp_prompt'
                                    caption: 'Prompt'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '1549a370fc0e4f95b68b55d5b3025937'
                        key: {
                            name: 'x_312586_chgimp_rel_candidate'
                            element: 'last_notified'
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: '15fd4ffc1ffd4b759a828a5c2ff8b648'
                        key: {
                            name: 'x_312586_chgimp_prompt'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '162cbe918d174b938735f8aa669537f7'
                        key: {
                            name: 'x_312586_chgimp_suggestion'
                            element: 'source'
                        }
                    },
                    {
                        table: 'sys_hub_action_output'
                        id: '173104008dc24833a9e3ce37daedf34c'
                        key: {
                            model: '2f8432eaa8fe451e860e724ce1d59d35'
                            element: 'model'
                        }
                    },
                    {
                        table: 'sys_hub_action_input'
                        id: '186777ace44748afa46f888a4af2c03f'
                        key: {
                            model: '3e5b495bbd424c0294826f3f8d01c811'
                            element: 'provider'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '191c0ae9b6da46ffb538fd94f8229cc9'
                        key: {
                            sys_security_acl: 'bfae587140ae486db7e1396a93e5494b'
                            sys_user_role: {
                                id: 'e1b8ae4ff07644ce80c948845a6b4e38'
                                key: {
                                    name: 'x_312586_chgimp.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_hub_action_output'
                        id: '1967ba189df64d898795ae60b7a44f54'
                        key: {
                            model: 'e0d552516fbf430288bd60dee4854f2a'
                            element: '__dont_treat_as_error__'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '1b6573b446064be9a428ab236778ddf8'
                        key: {
                            name: 'x_312586_chgimp_suggestion'
                            element: 'dismiss_reason'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '1bbf2569dab740f7810a135b63680c65'
                        key: {
                            name: 'x_312586_chgimp_assessment'
                            element: 'duration_ms'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '1c3c2d660959467a8ac217f074ed6fea'
                        key: {
                            sys_security_acl: '496d66c432e847c79c4ad5a0b3b45213'
                            sys_user_role: {
                                id: 'e1b8ae4ff07644ce80c948845a6b4e38'
                                key: {
                                    name: 'x_312586_chgimp.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_number'
                        id: '1ca677b3a59c4f068eed85b79ef9a429'
                        key: {
                            category: 'x_312586_chgimp_assessment'
                            prefix: 'CIA'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '1d638c1e533a404cae3819f680ab758f'
                        key: {
                            sys_ui_section: {
                                id: '29a311f2fe4e4ae8984d1466eea3364d'
                                key: {
                                    name: 'x_312586_chgimp_suggestion'
                                    caption: 'Trace'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.end_split'
                            position: '4'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '1dde92aa4f664714acbea3935b381991'
                        key: {
                            name: 'x_312586_chgimp_assessment'
                            element: 'trigger_reason'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '1e1380b8af9540f69128cacfd80fc81e'
                        key: {
                            name: 'x_312586_chgimp_suggestion'
                            element: 'dependency_type'
                            value: 'process'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: '1eaa9b75f6d34dd6bde059f4c3fbe8c6'
                        key: {
                            id: 'e0d552516fbf430288bd60dee4854f2a'
                            table: 'var__m_sys_hub_action_output_e0d552516fbf430288bd60dee4854f2a'
                            field: 'needs_llm'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '1ed0da62fda7496493120414b6101074'
                        key: {
                            sys_security_acl: '663cd8a3dccd490c8799acd65b693d8e'
                            sys_user_role: {
                                id: 'c7ea9b4f445848cab71d0e23ecabb308'
                                key: {
                                    name: 'x_312586_chgimp.user'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: '1fc30dafa2da4314b7ab8b0e86632a79'
                        key: {
                            id: '7273dc7f3e4849ba9d68b2504cd6dd6a'
                            table: 'var__m_sys_hub_step_ext_input_7273dc7f3e4849ba9d68b2504cd6dd6a'
                            field: 'assessment_id'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '2121a96b6133444b816b90816461307b'
                        key: {
                            sys_ui_section: {
                                id: '0769af5da1c7448abac64c78b9d79fac'
                                key: {
                                    name: 'x_312586_chgimp_suggestion'
                                    caption: 'Impact suggestion'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.end_split'
                            position: '11'
                        }
                    },
                    {
                        table: 'sys_ui_section'
                        id: '216eb0893efd47a4acaf3ecfb2daf867'
                        key: {
                            name: 'x_312586_chgimp_rel_candidate'
                            caption: 'Relationship to validate'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '225070216f5c416eb050b4729fe94edc'
                        key: {
                            sys_ui_section: {
                                id: '0769af5da1c7448abac64c78b9d79fac'
                                key: {
                                    name: 'x_312586_chgimp_suggestion'
                                    caption: 'Impact suggestion'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'decided_by'
                            position: '9'
                        }
                    },
                    {
                        table: 'sys_hub_step_ext_input'
                        id: '23618f32c31645da90f774b91e7ca7cb'
                        key: {
                            model: '573d354ea45f4ed696fe7ec5cbb8b403'
                            element: 'assessment_id'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '23b3046ce087415dbeade651bef22779'
                        key: {
                            sys_ui_section: {
                                id: 'aea14af1909f4230bada6ee830ded411'
                                key: {
                                    name: 'x_312586_chgimp_prompt'
                                    caption: 'Prompt'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.begin_split'
                            position: '0'
                        }
                    },
                    {
                        table: 'sys_hub_step_ext_output'
                        id: '2482bd5691f2456f8d9151fd8bf323a2'
                        key: {
                            model: 'c2134cc10b44413b98b066a3da0db561'
                            element: 'provider'
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: '251f4ff0bba246f382c5eda8c7e95345'
                        key: {
                            name: 'x_312586_chgimp_suggestion'
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: '253601a84d7f4694af6be5d91227da33'
                        key: {
                            name: 'x_312586_chgimp_prompt'
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: '26172fcf1d25452f8e84960b7fce5977'
                        key: {
                            id: '573d354ea45f4ed696fe7ec5cbb8b403'
                            table: 'var__m_sys_hub_step_ext_input_573d354ea45f4ed696fe7ec5cbb8b403'
                            field: 'assessment_id'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '26a6efdaaa24402cb648c10cb8c4281b'
                        key: {
                            name: 'change_request'
                            element: 'x_312586_chgimp_cross_team'
                            value: 'yes'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '2768e25cb8434448adbf3f2505d537f1'
                        key: {
                            sys_ui_section: {
                                id: '0769af5da1c7448abac64c78b9d79fac'
                                key: {
                                    name: 'x_312586_chgimp_suggestion'
                                    caption: 'Impact suggestion'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'decided_on'
                            position: '10'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '27caa43ca70c4e8b88d3ba13e2047852'
                        key: {
                            name: 'x_312586_chgimp_assessment'
                            element: 'prompt_version'
                        }
                    },
                    {
                        table: 'sys_ui_section'
                        id: '27d432fc38ce452099972e88a2f39dea'
                        key: {
                            name: 'x_312586_chgimp_svc_catalog'
                            caption: 'Candidate service catalog'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: '27e102ddcd794520a73c542fa9d2ee07'
                        key: {
                            name: 'change_request'
                            element: 'x_312586_chgimp_cross_team'
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: '28dd8b00b1dc4ba4b42f9205d31d7e78'
                        key: {
                            name: 'change_request'
                        }
                    },
                    {
                        table: 'sys_ui_section'
                        id: '29a311f2fe4e4ae8984d1466eea3364d'
                        key: {
                            name: 'x_312586_chgimp_suggestion'
                            caption: 'Trace'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_hub_action_output'
                        id: '2a6bc362202c4c149067749e165c32f1'
                        key: {
                            model: '2f8432eaa8fe451e860e724ce1d59d35'
                            element: '__action_status__'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '2ad0b6e826ae476586ffa59a9bb34c48'
                        key: {
                            sys_ui_section: {
                                id: '6c0f7924ada448caa442a238cd925788'
                                key: {
                                    name: 'x_312586_chgimp_assessment'
                                    caption: 'Assessment'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'state'
                            position: '3'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '2ec1f8567e2c4a55ba8fe5518b54b8c9'
                        key: {
                            sys_ui_section: {
                                id: 'aea14af1909f4230bada6ee830ded411'
                                key: {
                                    name: 'x_312586_chgimp_prompt'
                                    caption: 'Prompt'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'version'
                            position: '1'
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: '2fb33dd378264b08b5f4f2e63efc9001'
                        key: {
                            name: 'x_312586_chgimp_assessment'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '30d81be61ade4fb1a0832c92c4b1ae3b'
                        key: {
                            name: 'x_312586_chgimp_rel_candidate'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '31b5cdc37c1e4454a9b7e936df7b82c6'
                        key: {
                            sys_ui_section: {
                                id: '6c0f7924ada448caa442a238cd925788'
                                key: {
                                    name: 'x_312586_chgimp_assessment'
                                    caption: 'Assessment'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'change'
                            position: '2'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '32517279c93f42839e81a2326ff47d82'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: '29a311f2fe4e4ae8984d1466eea3364d'
                                key: {
                                    name: 'x_312586_chgimp_suggestion'
                                    caption: 'Trace'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'approval'
                            position: '2'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '3268c2d02fcc42a48a4de9a679c26970'
                        key: {
                            sys_ui_section: {
                                id: 'df065a387c544502b74044cd3426814c'
                                key: {
                                    name: 'x_312586_chgimp_assessment'
                                    caption: 'Audit'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'prompt_version'
                            position: '3'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '3271e8627c7044e7a505edccda7a925d'
                        key: {
                            name: 'x_312586_chgimp_prompt'
                            element: 'system_prompt'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '32e92e417069458a85ff56551ce814e3'
                        key: {
                            name: 'sysapproval_approver'
                            element: 'x_312586_chgimp_change'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_hub_step_ext_input'
                        id: '3448c969537d45deaebca62f55d81dad'
                        key: {
                            model: '573d354ea45f4ed696fe7ec5cbb8b403'
                            element: 'provider'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '34ad3ad3ebd0464abe0a0b1c4337b64b'
                        key: {
                            name: 'x_312586_chgimp_suggestion'
                            element: 'assessment'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '35848869a61941c184e42876192a2855'
                        key: {
                            name: 'x_312586_chgimp_rel_candidate'
                            element: 'child_service'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '358c0bb25ecf473e885a5290382c8764'
                        key: {
                            sys_ui_section: {
                                id: '6c0f7924ada448caa442a238cd925788'
                                key: {
                                    name: 'x_312586_chgimp_assessment'
                                    caption: 'Assessment'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.begin_split'
                            position: '0'
                        }
                    },
                    {
                        table: 'sys_ui_form'
                        id: '364f9ef469bd40469bee302fab6ce0c8'
                        key: {
                            name: 'x_312586_chgimp_prompt'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '369741e7e165477499ec2b7b96f5e876'
                        key: {
                            sys_security_acl: '258b4406d5884b76b511c93b8b0dff14'
                            sys_user_role: {
                                id: 'e1b8ae4ff07644ce80c948845a6b4e38'
                                key: {
                                    name: 'x_312586_chgimp.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '36f0869aecf74e47902221b47e118842'
                        key: {
                            sys_ui_section: {
                                id: '6c0f7924ada448caa442a238cd925788'
                                key: {
                                    name: 'x_312586_chgimp_assessment'
                                    caption: 'Assessment'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'number'
                            position: '1'
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: '382bfb3a50c342ef91900a55dd4b6874'
                        key: {
                            name: 'x_312586_chgimp_suggestion'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '3835ba94c3154778be454521ed93835c'
                        key: {
                            name: 'x_312586_chgimp_assessment'
                            element: 'rationale'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '391f8381f5ec465494a4c331f697293f'
                        key: {
                            sys_ui_section: {
                                id: 'aea14af1909f4230bada6ee830ded411'
                                key: {
                                    name: 'x_312586_chgimp_prompt'
                                    caption: 'Prompt'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'active'
                            position: '3'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '3936ac7a053f4c68985d48019df5000e'
                        key: {
                            name: 'x_312586_chgimp_suggestion'
                            element: 'decided_by'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '3971ff517aeb448dbf4e9c67d002760e'
                        key: {
                            name: 'x_312586_chgimp_rel_candidate'
                            element: 'validator'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '3a466397d9de4695bcd65b7549178046'
                        key: {
                            name: 'x_312586_chgimp_rel_candidate'
                            element: 'state'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '3a4e28f25630406eaa0e210c29f8dcd2'
                        key: {
                            name: 'x_312586_chgimp_prompt'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '3a79ffd231ab4078b786ba5de6365c6e'
                        key: {
                            name: 'x_312586_chgimp_assessment'
                            element: 'trigger_reason'
                            value: 'reassess'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '3b6798b2071d4cec9c2c1a4d7d184000'
                        key: {
                            name: 'x_312586_chgimp_assessment'
                            element: 'confidence'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: '3b726ec22f134357b765075c15367d41'
                        key: {
                            name: 'x_312586_chgimp_assessment'
                            element: 'routing'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '3c32c47df8584dd5920469e88bb16950'
                        key: {
                            name: 'x_312586_chgimp_suggestion'
                            element: 'evidence'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '3dacfbaab06c48b7be4262fdece9dcc0'
                        key: {
                            name: 'var__m_sys_hub_action_output_2f8432eaa8fe451e860e724ce1d59d35'
                            element: '__action_status__'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '3e5490b9f05d45c98a2ae42cb8e175f9'
                        key: {
                            sys_security_acl: 'c5586d233e72480dbd1e37c2e8420895'
                            sys_user_role: {
                                id: 'c7ea9b4f445848cab71d0e23ecabb308'
                                key: {
                                    name: 'x_312586_chgimp.user'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '3eae0333351d41cb836811969b66363c'
                        key: {
                            name: 'x_312586_chgimp_suggestion'
                            element: 'state'
                            value: 'auto_routed'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '3ee6adfe9d284f82b41fb98c399b3ac0'
                        key: {
                            name: 'x_312586_chgimp_suggestion'
                            element: 'dependency_type'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '3f7a3e95ed424e298c76a4c3827e76d7'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: '216eb0893efd47a4acaf3ecfb2daf867'
                                key: {
                                    name: 'x_312586_chgimp_rel_candidate'
                                    caption: 'Relationship to validate'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'origin_changes'
                            position: '14'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '4007da3e169c4aa8b9e097ff7b0a2e00'
                        key: {
                            name: 'x_312586_chgimp_assessment'
                            element: 'force'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_hub_action_output'
                        id: '400826c594174535a865e23744a3fe7c'
                        key: {
                            model: '2f8432eaa8fe451e860e724ce1d59d35'
                            element: 'ok'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '40f0e364b5c843f4acbbab66cf4efd33'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: '216eb0893efd47a4acaf3ecfb2daf867'
                                key: {
                                    name: 'x_312586_chgimp_rel_candidate'
                                    caption: 'Relationship to validate'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'error_message'
                            position: '16'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '40fde9804be4490b9f511232d1a3a219'
                        key: {
                            name: 'x_312586_chgimp_suggestion'
                            element: 'state'
                            value: 'dismissed'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '41499b39840443749e8c4a7f8e99c0e7'
                        key: {
                            name: 'sysapproval_approver'
                            element: 'x_312586_chgimp_change'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '41e78c0fe75b4a2e9470c31caa6e4c42'
                        key: {
                            sys_ui_section: {
                                id: '216eb0893efd47a4acaf3ecfb2daf867'
                                key: {
                                    name: 'x_312586_chgimp_rel_candidate'
                                    caption: 'Relationship to validate'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'decided_by'
                            position: '10'
                        }
                    },
                    {
                        table: 'sys_index'
                        id: '43f62b3a92e54fba8a5e7073929a1854'
                        key: {
                            logical_table_name: 'x_312586_chgimp_rel_candidate'
                            col_name_string: 'validator'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '43fa1900834140149c6427de0ed23799'
                        key: {
                            sys_ui_section: {
                                id: '0769af5da1c7448abac64c78b9d79fac'
                                key: {
                                    name: 'x_312586_chgimp_suggestion'
                                    caption: 'Impact suggestion'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'f7af0f89702d4bb7903a08aad2dc6abd'
                            position: '0'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '4445b695f9d845969837c2bfde1de4b6'
                        key: {
                            name: 'x_312586_chgimp_suggestion'
                            element: 'state'
                            value: 'superseded'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '44aaa3be338345bca3d69cfd6a080bac'
                        key: {
                            name: 'sysapproval_approver'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_form'
                        id: '44ea6cc19b0a4c2384017df5cc1021fa'
                        key: {
                            name: 'x_312586_chgimp_svc_catalog'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '453fda20cd564c39a1a3cfaa71805eac'
                        key: {
                            sys_ui_section: {
                                id: '27d432fc38ce452099972e88a2f39dea'
                                key: {
                                    name: 'x_312586_chgimp_svc_catalog'
                                    caption: 'Candidate service catalog'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'query_used'
                            position: '5'
                        }
                    },
                    {
                        table: 'sys_hub_action_output'
                        id: '45ef2b086b374e68bb6d168d1f352a6b'
                        key: {
                            model: 'e0d552516fbf430288bd60dee4854f2a'
                            element: '__action_status__'
                        }
                    },
                    {
                        table: 'sys_hub_action_output'
                        id: '46924b83a54b4d85a3e285dae892bc9d'
                        key: {
                            model: 'e0d552516fbf430288bd60dee4854f2a'
                            element: 'system_prompt'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '46b4ae00c63a48d7bf9b6e8c553ca667'
                        key: {
                            name: 'var__m_sys_hub_action_input_3e5b495bbd424c0294826f3f8d01c811'
                            element: 'ok'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '46ea603f6c124830af81ead1053f97c3'
                        key: {
                            name: 'var__m_sys_hub_action_input_e0d552516fbf430288bd60dee4854f2a'
                            element: 'assessment'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '46fc710117e94a37b8c4b79fd2c653d1'
                        key: {
                            name: 'x_312586_chgimp_svc_catalog'
                            element: 'service_count'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '4705104aaad74f59922c3eda126f4ff9'
                        key: {
                            sys_ui_section: {
                                id: '29a311f2fe4e4ae8984d1466eea3364d'
                                key: {
                                    name: 'x_312586_chgimp_suggestion'
                                    caption: 'Trace'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'rel_candidate'
                            position: '3'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '474b4d9350e84142b6117cdfdc4b92ee'
                        key: {
                            name: 'change_request'
                            element: 'x_312586_chgimp_cross_team'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_hub_action_input'
                        id: '4779a10cb49046ecbec7a2e339ef7371'
                        key: {
                            model: '3e5b495bbd424c0294826f3f8d01c811'
                            element: 'error'
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: '48baf58ebf77488b8e9e495a299f701f'
                        key: {
                            id: 'e0d552516fbf430288bd60dee4854f2a'
                            table: 'var__m_sys_hub_action_output_e0d552516fbf430288bd60dee4854f2a'
                            field: 'message'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '4907078f0b3a4e77b4aeb8d0da395caf'
                        key: {
                            name: 'x_312586_chgimp_svc_catalog'
                            element: 'name'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '4a20382542c547cbaa32e423b3d76d7c'
                        key: {
                            name: 'change_request'
                            element: 'x_312586_chgimp_cross_team'
                            value: 'unsure'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '4aadf9b0fd934c918708dfb7c434f2e5'
                        key: {
                            name: 'x_312586_chgimp_rel_candidate'
                            element: 'parent_service'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '4ab6b2a33a624be9ab6e5124af2d727a'
                        key: {
                            name: 'x_312586_chgimp_assessment'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '4b2c1596fc3c4d01bee74a814d50504f'
                        key: {
                            name: 'x_312586_chgimp_assessment'
                            element: 'classification'
                            value: 'cross_impact'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_hub_action_input'
                        id: '4b75e206526c43fb81aeffbc974657ad'
                        key: {
                            model: '3e5b495bbd424c0294826f3f8d01c811'
                            element: 'model'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '4bda36aeb6784539a6b0cb707f3a1270'
                        key: {
                            sys_security_acl: 'f30613cc17284022ac9e3c60d93c64e4'
                            sys_user_role: {
                                id: 'e1b8ae4ff07644ce80c948845a6b4e38'
                                key: {
                                    name: 'x_312586_chgimp.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '4bdbc7bbc2ef498a9551d9e1746ba809'
                        key: {
                            sys_security_acl: 'b0cabf4a42b84c25817767d3a07660ff'
                            sys_user_role: {
                                id: 'e1b8ae4ff07644ce80c948845a6b4e38'
                                key: {
                                    name: 'x_312586_chgimp.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '4c0ea9e6d1414c4caf3f8ba60c94abd4'
                        key: {
                            name: 'var__m_sys_hub_action_output_2f8432eaa8fe451e860e724ce1d59d35'
                            element: 'raw'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '4c83c3c398b14ca6a9952db8fb276868'
                        key: {
                            sys_ui_section: {
                                id: 'aea14af1909f4230bada6ee830ded411'
                                key: {
                                    name: 'x_312586_chgimp_prompt'
                                    caption: 'Prompt'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.split'
                            position: '2'
                        }
                    },
                    {
                        table: 'sys_hub_action_output'
                        id: '4c88f42dad754e7798065a5e6dbf6bee'
                        key: {
                            model: '3e5b495bbd424c0294826f3f8d01c811'
                            element: '__dont_treat_as_error__'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '4cbf36b5d91a4de7ab35ced18a539646'
                        key: {
                            sys_security_acl: 'fc3a1cd2f5c14a47abd5b265b8bed371'
                            sys_user_role: {
                                id: 'c7ea9b4f445848cab71d0e23ecabb308'
                                key: {
                                    name: 'x_312586_chgimp.user'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '4d01eb8bb25a4594a66c9c7948c45c67'
                        key: {
                            sys_ui_section: {
                                id: 'df065a387c544502b74044cd3426814c'
                                key: {
                                    name: 'x_312586_chgimp_assessment'
                                    caption: 'Audit'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.begin_split'
                            position: '0'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '4d633e665e1a4dc9837d419e9333fdbb'
                        key: {
                            name: 'x_312586_chgimp_rel_candidate'
                            element: 'rel_type'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '4e59df2683504f98a927477b5d38146b'
                        key: {
                            name: 'x_312586_chgimp_assessment'
                            element: 'number'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '4e7e579e513f4739a51b6b1ef4db179b'
                        key: {
                            name: 'x_312586_chgimp_suggestion'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '4ec1944a3fb348c587b6349c50d681c4'
                        key: {
                            sys_ui_section: {
                                id: '0769af5da1c7448abac64c78b9d79fac'
                                key: {
                                    name: 'x_312586_chgimp_suggestion'
                                    caption: 'Impact suggestion'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'change'
                            position: '2'
                        }
                    },
                    {
                        table: 'sys_hub_action_output'
                        id: '4f28603f0b734aee92494cbf163b3409'
                        key: {
                            model: '3e5b495bbd424c0294826f3f8d01c811'
                            element: 'message'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '4f3f46658d394dacb1bb7a575824c7a6'
                        key: {
                            document_key: 'c2134cc10b44413b98b066a3da0db561'
                            variable: '74315b04b3201300176b051a16a8dc2b'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '5001579f16ad4c98ba2493e90be0adad'
                        key: {
                            sys_ui_section: {
                                id: '216eb0893efd47a4acaf3ecfb2daf867'
                                key: {
                                    name: 'x_312586_chgimp_rel_candidate'
                                    caption: 'Relationship to validate'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'last_notified'
                            position: '12'
                        }
                    },
                    {
                        table: 'sys_index'
                        id: '5017d7a100ba427395f960d4f278a652'
                        key: {
                            logical_table_name: 'x_312586_chgimp_svc_catalog'
                            col_name_string: 'name'
                        }
                    },
                    {
                        table: 'sys_ui_form'
                        id: '505d95fa3c764f599f8ac1e6dd536876'
                        key: {
                            name: 'x_312586_chgimp_suggestion'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '508cd79646e740f7b469a19efddd2bec'
                        key: {
                            name: 'x_312586_chgimp_rel_candidate'
                            element: 'state'
                            value: 'validated'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '5100eed8d4624315a052ec9b1e5e3a20'
                        key: {
                            name: 'x_312586_chgimp_prompt'
                            element: 'active'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '5141cdd1591b486ca11f157d0eb81a23'
                        deleted: true
                        key: {
                            name: 'x_312586_chgimp_suggestion'
                            element: 'approval'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_action_role'
                        id: '515ad49ddd8c4897b86d71b1b7437c7b'
                        key: {
                            sys_ui_action: '7618269ac55b44779ba1f6010a6743d1'
                            sys_user_role: {
                                id: 'c7ea9b4f445848cab71d0e23ecabb308'
                                key: {
                                    name: 'x_312586_chgimp.user'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_index'
                        id: '5208d627bae049cf8d7005da4885204a'
                        key: {
                            logical_table_name: 'x_312586_chgimp_rel_candidate'
                            col_name_string: 'parent_service,child_service,rel_type'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '528e07a7e75842958483a008e909ae2e'
                        key: {
                            sys_ui_section: {
                                id: '6c0f7924ada448caa442a238cd925788'
                                key: {
                                    name: 'x_312586_chgimp_assessment'
                                    caption: 'Assessment'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'error_message'
                            position: '17'
                        }
                    },
                    {
                        table: 'sys_hub_action_input'
                        id: '52f9cebbccf94eabb6e34eb3c4e6c280'
                        key: {
                            model: '3e5b495bbd424c0294826f3f8d01c811'
                            element: 'assessment'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '53079e1382664ab09bd28e13b00d0f04'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: '216eb0893efd47a4acaf3ecfb2daf867'
                                key: {
                                    name: 'x_312586_chgimp_rel_candidate'
                                    caption: 'Relationship to validate'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.end_split'
                            position: '13'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '5376f8490e7e4e2b940563adfc060a12'
                        key: {
                            name: 'x_312586_chgimp_assessment'
                            element: 'reused_from'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '53a30861d9d0432fbcb5f3a7b3132544'
                        key: {
                            name: 'x_312586_chgimp_assessment'
                            element: 'primary_service'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '549a79b6f97140d7ab9c04c202974fe4'
                        key: {
                            name: 'x_312586_chgimp_suggestion'
                            element: 'decided_on'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '54c6849d6b444109986e4365cacaea03'
                        key: {
                            name: 'x_312586_chgimp_svc_catalog'
                            element: 'built_on'
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: '54d5616f0ce641c7808a4ac37a809eb4'
                        key: {
                            name: 'x_312586_chgimp_assessment'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '5573b4366c254e1bb627e6d11fb3c898'
                        key: {
                            name: 'x_312586_chgimp_suggestion'
                            element: 'dependency_type'
                            value: 'interface'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '56361342237b487c9c227396e5484c96'
                        key: {
                            name: 'x_312586_chgimp_suggestion'
                            element: 'source'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '5672f3c5e6204f64a924006bc46172ac'
                        key: {
                            name: 'var__m_sys_hub_action_output_3e5b495bbd424c0294826f3f8d01c811'
                            element: 'message'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '5682422eba3843e9b6048ccef24c6cf1'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: '29a311f2fe4e4ae8984d1466eea3364d'
                                key: {
                                    name: 'x_312586_chgimp_suggestion'
                                    caption: 'Trace'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.end_split'
                            position: '5'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '569e190455b24a3d8f2898d152cc78eb'
                        key: {
                            sys_ui_section: {
                                id: '216eb0893efd47a4acaf3ecfb2daf867'
                                key: {
                                    name: 'x_312586_chgimp_rel_candidate'
                                    caption: 'Relationship to validate'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'rel_type'
                            position: '4'
                        }
                    },
                    {
                        table: 'sys_hub_step_ext_input'
                        id: '56a21ce2a60b45d290e0f2a6b810ca2b'
                        key: {
                            model: '573d354ea45f4ed696fe7ec5cbb8b403'
                            element: 'model'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '56a8ab431fcc4a82984e808a1472e7dc'
                        key: {
                            document_key: '573d354ea45f4ed696fe7ec5cbb8b403'
                            variable: '74315b04b3201300176b051a16a8dc2b'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '56b9b9d7be1542789055df4acbafd7f8'
                        key: {
                            name: 'x_312586_chgimp_assessment'
                            element: 'error_message'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '56be7781f15448b18fde7ebcf3d89636'
                        key: {
                            name: 'x_312586_chgimp_suggestion'
                            element: 'source'
                            value: 'submitter'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '58e8e72a48534ae4a54aa01f70208eee'
                        key: {
                            name: 'x_312586_chgimp_svc_catalog'
                            element: 'name'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '5916ade3564345b5b78648791a082189'
                        key: {
                            name: 'x_312586_chgimp_assessment'
                            element: 'error_message'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '59414ccacfad41d88fedff68dc18ba9a'
                        key: {
                            name: 'x_312586_chgimp_assessment'
                            element: 'state'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '596c7968c82f4633b418ec4e7a991442'
                        key: {
                            sys_security_acl: 'a3916cb42a754e80b3f9cee2d02307de'
                            sys_user_role: {
                                id: 'e1b8ae4ff07644ce80c948845a6b4e38'
                                key: {
                                    name: 'x_312586_chgimp.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '5a503a7a87e8429680ea68a454f41600'
                        key: {
                            name: 'x_312586_chgimp_assessment'
                            element: 'reused_from'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '5b10fffa03eb4578bc37a14fef32a37b'
                        key: {
                            sys_ui_section: {
                                id: '216eb0893efd47a4acaf3ecfb2daf867'
                                key: {
                                    name: 'x_312586_chgimp_rel_candidate'
                                    caption: 'Relationship to validate'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'b2be706abe1d41b887901bc502f5cf98'
                            position: '0'
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: '5c4737c693fb4e7b8046fd8658642b9d'
                        key: {
                            id: '3e5b495bbd424c0294826f3f8d01c811'
                            table: 'var__m_sys_hub_action_output_3e5b495bbd424c0294826f3f8d01c811'
                            field: 'message'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '5d8219f7f6714c9c813349360efa4d09'
                        key: {
                            sys_security_acl: '7bccf665d0fc488bae25029e79a3a1b1'
                            sys_user_role: {
                                id: 'e1b8ae4ff07644ce80c948845a6b4e38'
                                key: {
                                    name: 'x_312586_chgimp.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_hub_step_ext_output'
                        id: '5d8600266abe464387267194b5aae444'
                        key: {
                            model: 'c2134cc10b44413b98b066a3da0db561'
                            element: 'ok'
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: '5e26ac0f1a184f01be046b9379cb1abe'
                        key: {
                            name: 'x_312586_chgimp_rel_candidate'
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: '5e539c5cbdda46cb99cb897a667d96a7'
                        key: {
                            id: '573d354ea45f4ed696fe7ec5cbb8b403'
                            table: 'var__m_sys_hub_step_ext_input_573d354ea45f4ed696fe7ec5cbb8b403'
                            field: 'duration_ms'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '5ed01afd9b8242adac754d77cfcebc8f'
                        key: {
                            name: 'x_312586_chgimp_assessment'
                            element: 'classification'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '5f2d8c40a82e4a4ba7938f2d0cd95106'
                        key: {
                            sys_ui_section: {
                                id: '0769af5da1c7448abac64c78b9d79fac'
                                key: {
                                    name: 'x_312586_chgimp_suggestion'
                                    caption: 'Impact suggestion'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.split'
                            position: '6'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '5f351ba80cdc4522b426c3d471178d1d'
                        key: {
                            sys_ui_section: {
                                id: '216eb0893efd47a4acaf3ecfb2daf867'
                                key: {
                                    name: 'x_312586_chgimp_rel_candidate'
                                    caption: 'Relationship to validate'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'last_confirmed'
                            position: '6'
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: '5f65506efc8649049d8fa8daa302a8b1'
                        key: {
                            id: '573d354ea45f4ed696fe7ec5cbb8b403'
                            table: 'var__m_sys_hub_step_ext_input_573d354ea45f4ed696fe7ec5cbb8b403'
                            field: 'error'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '5fbbbf3cec304e7baf02dbaa06a2b2aa'
                        key: {
                            document_key: '573d354ea45f4ed696fe7ec5cbb8b403'
                            variable: '71aa7f6647032200b4fad7527c9a719b'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '60a9bd5485904b23a1c8a778b5f36730'
                        key: {
                            name: 'x_312586_chgimp_rel_candidate'
                            element: 'decision_note'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '60df459acee14aa19a64aed3adf0d0f5'
                        key: {
                            sys_ui_section: {
                                id: '27d432fc38ce452099972e88a2f39dea'
                                key: {
                                    name: 'x_312586_chgimp_svc_catalog'
                                    caption: 'Candidate service catalog'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'built_on'
                            position: '2'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '61a4d08c4782426eb51b2c909aba4014'
                        key: {
                            name: 'x_312586_chgimp_rel_candidate'
                            element: 'origin_changes'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: '61c476cf209a418696058312d30a10f0'
                        key: {
                            id: '2f8432eaa8fe451e860e724ce1d59d35'
                            table: 'var__m_sys_hub_action_output_2f8432eaa8fe451e860e724ce1d59d35'
                            field: 'ok'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '62974d1ca3f44d84ac753d9049a063ad'
                        key: {
                            sys_ui_section: {
                                id: '216eb0893efd47a4acaf3ecfb2daf867'
                                key: {
                                    name: 'x_312586_chgimp_rel_candidate'
                                    caption: 'Relationship to validate'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'parent_service'
                            position: '2'
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: '634e53a74b234cbfa8c8323e2a10025e'
                        key: {
                            id: '573d354ea45f4ed696fe7ec5cbb8b403'
                            table: 'var__m_sys_hub_step_ext_input_573d354ea45f4ed696fe7ec5cbb8b403'
                            field: 'response'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '636355973ac34a46985423922f49875d'
                        key: {
                            sys_ui_section: {
                                id: '6c0f7924ada448caa442a238cd925788'
                                key: {
                                    name: 'x_312586_chgimp_assessment'
                                    caption: 'Assessment'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'force'
                            position: '12'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '6457f9ea48a947a2aca2b1b870493cac'
                        key: {
                            name: 'var__m_sys_hub_action_input_3e5b495bbd424c0294826f3f8d01c811'
                            element: 'error'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: '647f4538a1604999bb964f2d19b42e0d'
                        key: {
                            name: 'x_312586_chgimp_suggestion'
                            element: 'state'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '64e6c28065d04e2ab4501aa8c10a8447'
                        key: {
                            name: 'x_312586_chgimp_rel_candidate'
                            element: 'last_confirmed'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '64f4dd2aa2014d5d981647f5698b74a7'
                        key: {
                            name: 'x_312586_chgimp_assessment'
                            element: 'state'
                            value: 'stale'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_hub_step_ext_output'
                        id: '65b4cbf8308346239c9c98e2d4ac9ae1'
                        key: {
                            model: 'c2134cc10b44413b98b066a3da0db561'
                            element: 'error'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '6624886a6bc74cbebc49d72060d9d14f'
                        key: {
                            name: 'var__m_sys_hub_action_output_e0d552516fbf430288bd60dee4854f2a'
                            element: '__dont_treat_as_error__'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_index'
                        id: '67948e82129a4904b111befffa9d12a0'
                        key: {
                            logical_table_name: 'x_312586_chgimp_assessment'
                            col_name_string: 'input_hash'
                        }
                    },
                    {
                        table: 'sys_ui_form'
                        id: '6a9835d5132d47d7b939ac48b1a07536'
                        key: {
                            name: 'x_312586_chgimp_assessment'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '6b9987f6ea9646e2ab6dedcecdcc0cbf'
                        key: {
                            name: 'x_312586_chgimp_assessment'
                            element: 'primary_service_source'
                            value: 'change_text'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '6ba6ea1f17c24cb7a7262ec145023a7c'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: '216eb0893efd47a4acaf3ecfb2daf867'
                                key: {
                                    name: 'x_312586_chgimp_rel_candidate'
                                    caption: 'Relationship to validate'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'cmdb_relationship'
                            position: '12'
                        }
                    },
                    {
                        table: 'sys_ui_section'
                        id: '6c0f7924ada448caa442a238cd925788'
                        key: {
                            name: 'x_312586_chgimp_assessment'
                            caption: 'Assessment'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '6d84478c083e4b4294e2e6454e90ee40'
                        key: {
                            name: 'var__m_sys_hub_action_input_3e5b495bbd424c0294826f3f8d01c811'
                            element: 'raw'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: '6dc9c8c35ad24315a61a4de91bda6a84'
                        key: {
                            id: '573d354ea45f4ed696fe7ec5cbb8b403'
                            table: 'var__m_sys_hub_step_ext_input_573d354ea45f4ed696fe7ec5cbb8b403'
                            field: 'model'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '6dd45794641d4ea3a4426938d5460079'
                        key: {
                            name: 'x_312586_chgimp_suggestion'
                            element: 'change'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '6e1b30b417fc44779cdac8c38a03aebd'
                        key: {
                            sys_ui_section: {
                                id: '0769af5da1c7448abac64c78b9d79fac'
                                key: {
                                    name: 'x_312586_chgimp_suggestion'
                                    caption: 'Impact suggestion'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.begin_split'
                            position: '1'
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: '71124f14a9204108b251a63e0b76a3ab'
                        key: {
                            name: 'x_312586_chgimp_svc_catalog'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '71210de88756415aae97e7e25672d92c'
                        key: {
                            sys_ui_section: {
                                id: 'aea14af1909f4230bada6ee830ded411'
                                key: {
                                    name: 'x_312586_chgimp_prompt'
                                    caption: 'Prompt'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'notes'
                            position: '6'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '712acbc21d5c4dc3bb96e07345a9b35b'
                        key: {
                            sys_ui_section: {
                                id: '216eb0893efd47a4acaf3ecfb2daf867'
                                key: {
                                    name: 'x_312586_chgimp_rel_candidate'
                                    caption: 'Relationship to validate'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'validated_on'
                            position: '11'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '71734d1d4d6c42fabb55c7fd7314c529'
                        key: {
                            name: 'x_312586_chgimp_assessment'
                            element: 'routing'
                            value: 'return_to_owner'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '71d4eb636dac4ed1bd293f2413aa009f'
                        key: {
                            name: 'x_312586_chgimp_assessment'
                            element: 'input_hash'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '726446b0213742f189d7c7f5116a3fa8'
                        key: {
                            name: 'x_312586_chgimp_assessment'
                            element: 'model'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '72a32e8d2d1e42ae99d1ab930c7390ca'
                        key: {
                            name: 'change_request'
                            element: 'x_312586_chgimp_cross_team'
                            value: 'no'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '73c3bdaefc8e475fa99e2e2be76acc00'
                        key: {
                            name: 'x_312586_chgimp_prompt'
                            element: 'version'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '74006f920f0e43649238dfbc9dd0cea9'
                        key: {
                            name: 'x_312586_chgimp_prompt'
                            element: 'active'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '752b64b7a70b40099274bd8c1271dc3f'
                        key: {
                            name: 'x_312586_chgimp_rel_candidate'
                            element: 'state'
                            value: 'pending_validation'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '7606db6210e5432295de74925050ac2a'
                        key: {
                            sys_ui_section: {
                                id: '6c0f7924ada448caa442a238cd925788'
                                key: {
                                    name: 'x_312586_chgimp_assessment'
                                    caption: 'Assessment'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.split'
                            position: '7'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '767b6e7dffc9483e981fd5d900635aa6'
                        key: {
                            name: 'x_312586_chgimp_assessment'
                            element: 'primary_service_source'
                            value: 'submitter'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: '7694b9489d6f4ddeb43f997452d5e3e3'
                        key: {
                            name: 'x_312586_chgimp_assessment'
                            element: 'primary_service_source'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '769dcebcaf3142efacbd336918efcc98'
                        key: {
                            name: 'x_312586_chgimp_assessment'
                            element: 'routing'
                            value: 'owner_confirmation'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '76f9763df1f0425b8a9e8c8ed10bebbd'
                        key: {
                            sys_ui_section: {
                                id: '27d432fc38ce452099972e88a2f39dea'
                                key: {
                                    name: 'x_312586_chgimp_svc_catalog'
                                    caption: 'Candidate service catalog'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'payload'
                            position: '8'
                        }
                    },
                    {
                        table: 'sys_hub_action_output'
                        id: '772837548c1e4b919a3ce503336f29ef'
                        key: {
                            model: '2f8432eaa8fe451e860e724ce1d59d35'
                            element: 'raw'
                        }
                    },
                    {
                        table: 'sys_user_role_contains'
                        id: '7841a3d678494e87b25a05828eec990b'
                        key: {
                            role: {
                                id: '904ceb6816f348e1b9a1e46a3d84ce32'
                                key: {
                                    name: 'itil'
                                }
                            }
                            contains: {
                                id: 'c7ea9b4f445848cab71d0e23ecabb308'
                                key: {
                                    name: 'x_312586_chgimp.user'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '789cdaed74fc4411bb4dbdacf4e30828'
                        key: {
                            name: 'x_312586_chgimp_rel_candidate'
                            element: 'origin_changes'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '796dbaffe66c479fb250be0d0da99536'
                        key: {
                            sys_ui_section: {
                                id: '6c0f7924ada448caa442a238cd925788'
                                key: {
                                    name: 'x_312586_chgimp_assessment'
                                    caption: 'Assessment'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'rationale'
                            position: '15'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '7a69f8f0da3146cfa473f9b2d50f6e27'
                        key: {
                            sys_ui_section: {
                                id: 'df065a387c544502b74044cd3426814c'
                                key: {
                                    name: 'x_312586_chgimp_assessment'
                                    caption: 'Audit'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'provider'
                            position: '1'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '7a7428e003544988a22046f993d900af'
                        key: {
                            name: 'x_312586_chgimp_rel_candidate'
                            element: 'rel_type'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_hub_action_input'
                        id: '7c2925559bf64649b5f2fbd4ac2857cf'
                        key: {
                            model: 'e0d552516fbf430288bd60dee4854f2a'
                            element: 'assessment'
                        }
                    },
                    {
                        table: 'sys_hub_step_ext_input'
                        id: '7c4a4f1c4e8a42c8a81cf61ffc230ff7'
                        key: {
                            model: '573d354ea45f4ed696fe7ec5cbb8b403'
                            element: 'duration_ms'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '7da21a73442448d49b817ee225fb8d01'
                        key: {
                            name: 'x_312586_chgimp_svc_catalog'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '7e5d20c26c6f4e2785a663dd582ee5b6'
                        key: {
                            name: 'x_312586_chgimp_rel_candidate'
                            element: 'last_notified'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_action_role'
                        id: '7ed30bd6eeb746b1b5df11ba3a732a53'
                        key: {
                            sys_ui_action: 'fef63a0f597e4d25ad2d6395f2d3dac7'
                            sys_user_role: {
                                id: 'c7ea9b4f445848cab71d0e23ecabb308'
                                key: {
                                    name: 'x_312586_chgimp.user'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '7f1b146f2e0b47d39b12a33664fff9bc'
                        key: {
                            sys_ui_section: {
                                id: '216eb0893efd47a4acaf3ecfb2daf867'
                                key: {
                                    name: 'x_312586_chgimp_rel_candidate'
                                    caption: 'Relationship to validate'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'origin_changes'
                            position: '15'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '7f8d85a9641c4873b5dfc64c747b5802'
                        key: {
                            name: 'x_312586_chgimp_suggestion'
                            element: 'dependency_type'
                            value: 'data'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '7fa5c885c5ce4cb9beded094932aec85'
                        key: {
                            name: 'sysapproval_approver'
                            element: 'x_312586_chgimp_group'
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: '8091463dd4184330b3ea95d7e630b363'
                        key: {
                            id: 'c2134cc10b44413b98b066a3da0db561'
                            table: 'var__m_sys_hub_step_ext_input_c2134cc10b44413b98b066a3da0db561'
                            field: 'system_prompt'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: '80c26b60e267485b9714bcb16d11fc89'
                        key: {
                            name: 'x_312586_chgimp_assessment'
                            element: 'trigger_reason'
                        }
                    },
                    {
                        table: 'sys_hub_step_ext_input'
                        id: '80f274308622477884260d518f969f1d'
                        key: {
                            model: '573d354ea45f4ed696fe7ec5cbb8b403'
                            element: 'response'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '826540f930304cc6828b09ce6d88a72c'
                        key: {
                            sys_ui_section: {
                                id: '29a311f2fe4e4ae8984d1466eea3364d'
                                key: {
                                    name: 'x_312586_chgimp_suggestion'
                                    caption: 'Trace'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.begin_split'
                            position: '0'
                        }
                    },
                    {
                        table: 'sys_hub_step_ext_input'
                        id: '827de9184a2444c198c8965e2a33f70d'
                        key: {
                            model: '573d354ea45f4ed696fe7ec5cbb8b403'
                            element: 'raw'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '833ce2f19ac8415e8f61d02e2546ec6c'
                        key: {
                            name: 'x_312586_chgimp_assessment'
                            element: 'prompt_version'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_hub_step_ext_input'
                        id: '83595052a2ee49269d9bf1b806036f8c'
                        key: {
                            model: 'c2134cc10b44413b98b066a3da0db561'
                            element: 'system_prompt'
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: '838fc0ce09c8460db614a13a42ba54c2'
                        key: {
                            id: '2f8432eaa8fe451e860e724ce1d59d35'
                            table: 'var__m_sys_hub_action_output_2f8432eaa8fe451e860e724ce1d59d35'
                            field: 'error'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '844266c4df0e4b7990977e82549bfcc7'
                        key: {
                            sys_ui_section: {
                                id: '216eb0893efd47a4acaf3ecfb2daf867'
                                key: {
                                    name: 'x_312586_chgimp_rel_candidate'
                                    caption: 'Relationship to validate'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'error_message'
                            position: '17'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '845a2459c8314628a6c8d0b0b7f4f197'
                        key: {
                            name: 'x_312586_chgimp_rel_candidate'
                            element: 'decided_by'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '85d69cf3f04c45d2ab4811a943b57f4d'
                        key: {
                            sys_ui_section: {
                                id: '27d432fc38ce452099972e88a2f39dea'
                                key: {
                                    name: 'x_312586_chgimp_svc_catalog'
                                    caption: 'Candidate service catalog'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'truncated'
                            position: '7'
                        }
                    },
                    {
                        table: 'sys_hub_step_ext_output'
                        id: '86f4e2f76c3c448d9b863c8865923cad'
                        key: {
                            model: '573d354ea45f4ed696fe7ec5cbb8b403'
                            element: 'message'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '879aa965d637499da572a36dcc82c87f'
                        key: {
                            name: 'x_312586_chgimp_rel_candidate'
                            element: 'parent_service'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '87de045aed52403da9a12c9116569d89'
                        key: {
                            sys_ui_section: {
                                id: '0769af5da1c7448abac64c78b9d79fac'
                                key: {
                                    name: 'x_312586_chgimp_suggestion'
                                    caption: 'Impact suggestion'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'state'
                            position: '7'
                        }
                    },
                    {
                        table: 'sys_hub_action_output'
                        id: '88a4327cdef3448eb38c44edd3849267'
                        key: {
                            model: 'e0d552516fbf430288bd60dee4854f2a'
                            element: 'needs_llm'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '88be6a06e153405a9ac24d93a7df6d4c'
                        key: {
                            sys_ui_section: {
                                id: '0769af5da1c7448abac64c78b9d79fac'
                                key: {
                                    name: 'x_312586_chgimp_suggestion'
                                    caption: 'Impact suggestion'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'evidence'
                            position: '12'
                        }
                    },
                    {
                        table: 'sys_hub_action_input'
                        id: '88f745e1d4554d7c9bf95cc2e05a8289'
                        key: {
                            model: '2f8432eaa8fe451e860e724ce1d59d35'
                            element: 'system_prompt'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '8914b1d86be34b0ba0df093e846f093d'
                        key: {
                            sys_ui_section: {
                                id: 'df065a387c544502b74044cd3426814c'
                                key: {
                                    name: 'x_312586_chgimp_assessment'
                                    caption: 'Audit'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.end_split'
                            position: '7'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: '8927696a96274cdd9fe443a25d9c2672'
                        key: {
                            name: 'x_312586_chgimp_assessment'
                            element: 'state'
                        }
                    },
                    {
                        table: 'sys_hub_step_ext_input'
                        id: '8937a5a0698b499dafd221311466968c'
                        key: {
                            model: 'c2134cc10b44413b98b066a3da0db561'
                            element: 'payload'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: '893d3d521f504694bc4c2d668fa7e793'
                        key: {
                            name: 'x_312586_chgimp_assessment'
                            element: 'classification'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '8ad2e3d054aa4f409edd2c944627a3c6'
                        key: {
                            sys_security_acl: 'e34d4550ff1043188d5dbe164ed2a7f3'
                            sys_user_role: {
                                id: 'e1b8ae4ff07644ce80c948845a6b4e38'
                                key: {
                                    name: 'x_312586_chgimp.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_hub_action_output'
                        id: '8b4153ed263841cc949723036419c8a4'
                        key: {
                            model: '2f8432eaa8fe451e860e724ce1d59d35'
                            element: '__dont_treat_as_error__'
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: '8b9a0ed532574a51b23fb11f65077d06'
                        key: {
                            name: 'x_312586_chgimp_rel_candidate'
                        }
                    },
                    {
                        table: 'sys_index'
                        id: '8cb547f6171a42c3a419d28957dbf2fb'
                        key: {
                            logical_table_name: 'x_312586_chgimp_suggestion'
                            col_name_string: 'change'
                        }
                    },
                    {
                        table: 'sys_hub_action_output'
                        id: '8d653a1eac9c49eb8015cfa70b400a3c'
                        key: {
                            model: 'e0d552516fbf430288bd60dee4854f2a'
                            element: 'payload'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '8e5bfca019174d79b81ef01c33a9ecd3'
                        key: {
                            name: 'x_312586_chgimp_svc_catalog'
                            element: 'built_on'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '8f3add90d8624d51a36bf6e48c365124'
                        key: {
                            sys_ui_section: {
                                id: '6c0f7924ada448caa442a238cd925788'
                                key: {
                                    name: 'x_312586_chgimp_assessment'
                                    caption: 'Assessment'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'primary_service'
                            position: '8'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '8f9c83b8fce14051a80f584e159423a3'
                        key: {
                            sys_ui_section: {
                                id: '216eb0893efd47a4acaf3ecfb2daf867'
                                key: {
                                    name: 'x_312586_chgimp_rel_candidate'
                                    caption: 'Relationship to validate'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.begin_split'
                            position: '1'
                        }
                    },
                    {
                        table: 'sys_ui_form_section'
                        id: '8f9f152495ab4a91810572837fa26a09'
                        key: {
                            sys_ui_form: {
                                id: '505d95fa3c764f599f8ac1e6dd536876'
                                key: {
                                    name: 'x_312586_chgimp_suggestion'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            sys_ui_section: {
                                id: '29a311f2fe4e4ae8984d1466eea3364d'
                                key: {
                                    name: 'x_312586_chgimp_suggestion'
                                    caption: 'Trace'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '8facfda6081348c58432e50bd052401f'
                        key: {
                            document_key: '7273dc7f3e4849ba9d68b2504cd6dd6a'
                            variable: '71aa7f6647032200b4fad7527c9a719b'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '8fc90656530c4988abd3349ad4aadab0'
                        key: {
                            name: 'x_312586_chgimp_suggestion'
                            element: 'support_group'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '905340de15f04237bc888739187f79cc'
                        key: {
                            name: 'sysapproval_approver'
                            element: 'x_312586_chgimp_services'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '90cc9d413e984cf9b37627a96f52beae'
                        key: {
                            name: 'x_312586_chgimp_assessment'
                            element: 'request_payload'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '90eb3f93ecec4a6d8d7d97dccaf5d82c'
                        key: {
                            sys_ui_section: {
                                id: '216eb0893efd47a4acaf3ecfb2daf867'
                                key: {
                                    name: 'x_312586_chgimp_rel_candidate'
                                    caption: 'Relationship to validate'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'decision_note'
                            position: '16'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: '914c9371684e43318ba59d215f334a0e'
                        key: {
                            name: 'x_312586_chgimp_rel_candidate'
                            element: 'state'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '91eec0336fd2485cb697fd09fdb9024b'
                        key: {
                            name: 'x_312586_chgimp_assessment'
                            element: 'confidence'
                            value: 'high'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '927b563cf768489bb94580a28c12b3af'
                        key: {
                            name: 'x_312586_chgimp_prompt'
                            element: 'version'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '946cfe822ad0478b8870d97f3db784f2'
                        key: {
                            name: 'var__m_sys_hub_action_output_e0d552516fbf430288bd60dee4854f2a'
                            element: 'payload'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '94cde215995b4874b9a8def1c391f283'
                        key: {
                            document_key: 'c2134cc10b44413b98b066a3da0db561'
                            variable: '71aa7f6647032200b4fad7527c9a719b'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '960d0fad666d422694b69bccf16fa0cd'
                        key: {
                            name: 'x_312586_chgimp_assessment'
                            element: 'confidence'
                            value: 'low'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '96f3a19d6ff44674af6e94ef5a03c898'
                        key: {
                            sys_ui_section: {
                                id: 'df065a387c544502b74044cd3426814c'
                                key: {
                                    name: 'x_312586_chgimp_assessment'
                                    caption: 'Audit'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'model'
                            position: '2'
                        }
                    },
                    {
                        table: 'sys_ui_form_section'
                        id: '971a7c4c2bd74a28ab20b8ba8c55b4e5'
                        key: {
                            sys_ui_form: {
                                id: '6a9835d5132d47d7b939ac48b1a07536'
                                key: {
                                    name: 'x_312586_chgimp_assessment'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            sys_ui_section: {
                                id: '6c0f7924ada448caa442a238cd925788'
                                key: {
                                    name: 'x_312586_chgimp_assessment'
                                    caption: 'Assessment'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '975e4fd32ab044d4a86ab4b8236cf4ab'
                        key: {
                            sys_ui_section: {
                                id: '216eb0893efd47a4acaf3ecfb2daf867'
                                key: {
                                    name: 'x_312586_chgimp_rel_candidate'
                                    caption: 'Relationship to validate'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'state'
                            position: '8'
                        }
                    },
                    {
                        table: 'sys_index'
                        id: '980e6c49f856497291b4f4d4827bc96a'
                        key: {
                            logical_table_name: 'x_312586_chgimp_prompt'
                            col_name_string: 'version'
                        }
                    },
                    {
                        table: 'sys_hub_step_ext_output'
                        id: '9882f00996f64a38845b13ae2746dbef'
                        key: {
                            model: 'c2134cc10b44413b98b066a3da0db561'
                            element: 'raw'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '9914975ede0e48c392402c548ab96a95'
                        key: {
                            name: 'x_312586_chgimp_suggestion'
                            element: 'source'
                            value: 'agent'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '9a57e5f08dbf4d688bacb3d538a2436e'
                        key: {
                            name: 'x_312586_chgimp_assessment'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '9b2be95a6e6f498c84d78f223c5d4098'
                        key: {
                            name: 'x_312586_chgimp_assessment'
                            element: 'plan_flags'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '9b4b22a24ea1424185e09e94cb484f0f'
                        key: {
                            name: 'var__m_sys_hub_action_output_e0d552516fbf430288bd60dee4854f2a'
                            element: '__action_status__'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '9bcee965493349598aa740344a9a3480'
                        key: {
                            name: 'x_312586_chgimp_rel_candidate'
                            element: 'cmdb_relationship'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '9c04bbcdc2684795b79ed3777b7b9881'
                        key: {
                            sys_security_acl: '53b0025098fc4008a627efb16b4e4413'
                            sys_user_role: {
                                id: 'c7ea9b4f445848cab71d0e23ecabb308'
                                key: {
                                    name: 'x_312586_chgimp.user'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '9c0e864e4edd4099825388ed4f6b24d0'
                        key: {
                            name: 'x_312586_chgimp_assessment'
                            element: 'submitter_contradicted'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: '9c5dd770083c4ffdb8fc88bdccbf0981'
                        key: {
                            name: 'sysapproval_approver'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '9ca865d768ea4533a4a3998d2872b70a'
                        key: {
                            name: 'x_312586_chgimp_assessment'
                            element: 'routing'
                            value: 'technical_only'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '9d1c056c03354e219d6266656a73aa17'
                        key: {
                            name: 'x_312586_chgimp_suggestion'
                            element: 'decided_on'
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: '9d5370f4434d4e82841e100ae154232d'
                        key: {
                            name: 'sysapproval_approver'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '9e696313d9604a2e872fc5e1bd846182'
                        key: {
                            name: 'x_312586_chgimp_suggestion'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '9e6cf6cb9e3342909833f32a0afe7078'
                        key: {
                            name: 'x_312586_chgimp_assessment'
                            element: 'state'
                            value: 'complete'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '9f1d29ec71994efaacdca50507728439'
                        key: {
                            name: 'x_312586_chgimp_rel_candidate'
                            element: 'occurrences'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '9f39ee2e69e9445a9c499960242af73e'
                        key: {
                            name: 'x_312586_chgimp_assessment'
                            element: 'classification'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '9f99474c8de14ed4bfe212efa9320788'
                        key: {
                            name: 'x_312586_chgimp_rel_candidate'
                            element: 'state'
                            value: 'rejected'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'a0beea4707cc4604892c38231f9d82eb'
                        key: {
                            name: 'x_312586_chgimp_suggestion'
                            element: 'state'
                            value: 'confirmed'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'a0ea0a9fd6bc49d290bd09080c0451ef'
                        key: {
                            name: 'x_312586_chgimp_rel_candidate'
                            element: 'error_message'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_index'
                        id: 'a1d48f5cafec4c87b0c2923d10e7424e'
                        key: {
                            logical_table_name: 'x_312586_chgimp_assessment'
                            col_name_string: 'change'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'a2f573141494495bacfc6f5de705176b'
                        key: {
                            name: 'x_312586_chgimp_assessment'
                            element: 'request_payload'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'a3e0c98aeac14306b9536cc960022e16'
                        key: {
                            name: 'x_312586_chgimp_assessment'
                            element: 'routing'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'a52ed7c2a0fd45009f8e29dd628f68d1'
                        key: {
                            name: 'var__m_sys_hub_action_output_2f8432eaa8fe451e860e724ce1d59d35'
                            element: 'provider'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'a5e2d44bc02a4effbf8ba2cce72ab783'
                        key: {
                            name: 'x_312586_chgimp_assessment'
                            element: 'submitter_contradicted'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'a6e097d568744dacb8d9b2e9cfcb2bf0'
                        key: {
                            sys_ui_section: {
                                id: '216eb0893efd47a4acaf3ecfb2daf867'
                                key: {
                                    name: 'x_312586_chgimp_rel_candidate'
                                    caption: 'Relationship to validate'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.split'
                            position: '7'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'a76d86ec38b5417bbb39292c29829127'
                        key: {
                            name: 'x_312586_chgimp_suggestion'
                            element: 'impacted_service'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'a770896405fe4ff9ac8497139636a5b2'
                        key: {
                            name: 'x_312586_chgimp_assessment'
                            element: 'number'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'a7c06b9974a141bbbdf1a3f3325c9ca5'
                        key: {
                            name: 'x_312586_chgimp_assessment'
                            element: 'routing'
                            value: 'fallback_cab'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: 'a873b457490748f388b9793f8c48df75'
                        key: {
                            id: '573d354ea45f4ed696fe7ec5cbb8b403'
                            table: 'var__m_sys_hub_step_ext_input_573d354ea45f4ed696fe7ec5cbb8b403'
                            field: 'provider'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'a883b869412545feb61abf7d96038e0e'
                        key: {
                            sys_ui_section: {
                                id: 'df065a387c544502b74044cd3426814c'
                                key: {
                                    name: 'x_312586_chgimp_assessment'
                                    caption: 'Audit'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.split'
                            position: '4'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'a897ff8c53be4736a44a8e6bcb3ce8b4'
                        deleted: true
                        key: {
                            name: 'x_312586_chgimp_suggestion'
                            element: 'approval'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'aa7ec9a38b964a4d975bb23e7a4a23d2'
                        key: {
                            sys_ui_section: {
                                id: '6c0f7924ada448caa442a238cd925788'
                                key: {
                                    name: 'x_312586_chgimp_assessment'
                                    caption: 'Assessment'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'primary_service_source'
                            position: '9'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'aab25d5425454274a66ffd0a3edb240c'
                        key: {
                            name: 'x_312586_chgimp_assessment'
                            element: 'provider'
                        }
                    },
                    {
                        table: 'sys_hub_step_ext_output'
                        id: 'aac67797a61e44b1945d458fb26aaffc'
                        key: {
                            model: 'c2134cc10b44413b98b066a3da0db561'
                            element: 'response'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'aaf6d5019ddb4749bd50d2432e72bb8c'
                        key: {
                            sys_ui_section: {
                                id: '6c0f7924ada448caa442a238cd925788'
                                key: {
                                    name: 'x_312586_chgimp_assessment'
                                    caption: 'Assessment'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'trigger_reason'
                            position: '11'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'ab45a9848f4946439a92403e4f59b527'
                        key: {
                            sys_security_acl: 'f81bd3b284e04f88a41347e0cb78f356'
                            sys_user_role: {
                                id: 'e1b8ae4ff07644ce80c948845a6b4e38'
                                key: {
                                    name: 'x_312586_chgimp.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'aba4315d42e849edac67b1b344c5f758'
                        key: {
                            name: 'x_312586_chgimp_suggestion'
                            element: 'dependency_type'
                            value: 'shared_component'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'ac6034bf40da4611add89ede2bbc185d'
                        key: {
                            sys_security_acl: '816ff4e5d17c4570ad2426414f56d1b3'
                            sys_user_role: {
                                id: 'e1b8ae4ff07644ce80c948845a6b4e38'
                                key: {
                                    name: 'x_312586_chgimp.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'acbe31f5b89a456ca8e7f58b19e2990b'
                        key: {
                            name: 'x_312586_chgimp_suggestion'
                            element: 'rel_candidate'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'adcfc5f2915a49ec8cb1fd1207a93d43'
                        key: {
                            name: 'x_312586_chgimp_assessment'
                            element: 'change'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'ae67fb618b9b4253a64b74684fe1ea37'
                        key: {
                            sys_ui_section: {
                                id: '6c0f7924ada448caa442a238cd925788'
                                key: {
                                    name: 'x_312586_chgimp_assessment'
                                    caption: 'Assessment'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'confidence'
                            position: '5'
                        }
                    },
                    {
                        table: 'sys_hub_action_input'
                        id: 'ae9ba55c3a0c4161b47923098f5c2496'
                        key: {
                            model: '3e5b495bbd424c0294826f3f8d01c811'
                            element: 'response'
                        }
                    },
                    {
                        table: 'sys_ui_section'
                        id: 'aea14af1909f4230bada6ee830ded411'
                        key: {
                            name: 'x_312586_chgimp_prompt'
                            caption: 'Prompt'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: 'af06b71d7dee49ff8200fa8b99277a58'
                        key: {
                            name: 'change_request'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'afd8caad0a0346d6a4763d14268d0f88'
                        key: {
                            name: 'x_312586_chgimp_suggestion'
                            element: 'state'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'b115b4dda18248449078bbaaffac474d'
                        key: {
                            name: 'x_312586_chgimp_rel_candidate'
                            element: 'state'
                            value: 'created'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: 'b198744a6822482693b1cc1826c40729'
                        key: {
                            id: '2f8432eaa8fe451e860e724ce1d59d35'
                            table: 'var__m_sys_hub_action_output_2f8432eaa8fe451e860e724ce1d59d35'
                            field: 'duration_ms'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'b29c3814a80f4df5bc164fbd97c26d05'
                        key: {
                            sys_security_acl: '0d6d0be145fe46cfb9d461deeb19c5a6'
                            sys_user_role: {
                                id: 'e1b8ae4ff07644ce80c948845a6b4e38'
                                key: {
                                    name: 'x_312586_chgimp.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'b47a3bb87f464b76988f58f28b0b315b'
                        key: {
                            name: 'x_312586_chgimp_assessment'
                            element: 'trigger_reason'
                            value: 'plan_changed'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'b4d70420a35c41bdb4c10d1679c55812'
                        key: {
                            name: 'x_312586_chgimp_prompt'
                            element: 'system_prompt'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'b53f375405a44e4b9760acb698afadce'
                        key: {
                            name: 'var__m_sys_hub_action_output_2f8432eaa8fe451e860e724ce1d59d35'
                            element: '__dont_treat_as_error__'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_hub_action_input'
                        id: 'b611ce54d76d420ba253c2a2a8ba321b'
                        key: {
                            model: '3e5b495bbd424c0294826f3f8d01c811'
                            element: 'raw'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'b6c2e3957ae34b74bbbeee295b211418'
                        key: {
                            name: 'x_312586_chgimp_suggestion'
                            element: 'source'
                            value: 'cmdb_relationship'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_index'
                        id: 'b762fb5e9f5348c8be4b104527ed1abf'
                        key: {
                            logical_table_name: 'x_312586_chgimp_suggestion'
                            col_name_string: 'assessment'
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: 'b84a064f14b34464a9f1a1ab260e9f8f'
                        key: {
                            id: 'e0d552516fbf430288bd60dee4854f2a'
                            table: 'var__m_sys_hub_action_output_e0d552516fbf430288bd60dee4854f2a'
                            field: 'system_prompt'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'b856078268ee4b37ac69ea39ba2e6524'
                        key: {
                            name: 'x_312586_chgimp_assessment'
                            element: 'routing'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'b915edc80379415d89a1ddb7ddfd7735'
                        key: {
                            name: 'x_312586_chgimp_assessment'
                            element: 'primary_service_source'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'ba14479a776048c9ba557b8a12188cf6'
                        key: {
                            name: 'var__m_sys_hub_action_input_3e5b495bbd424c0294826f3f8d01c811'
                            element: 'assessment'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_form_section'
                        id: 'bb62cf864d5e4662b135315d922f2735'
                        key: {
                            sys_ui_form: {
                                id: '0b845a27e08d4ba2b0f0d7e43787459b'
                                key: {
                                    name: 'x_312586_chgimp_rel_candidate'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            sys_ui_section: {
                                id: '216eb0893efd47a4acaf3ecfb2daf867'
                                key: {
                                    name: 'x_312586_chgimp_rel_candidate'
                                    caption: 'Relationship to validate'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'bbd903745ac04ae8a7eff1f2bb9efcd4'
                        key: {
                            sys_ui_section: {
                                id: '6c0f7924ada448caa442a238cd925788'
                                key: {
                                    name: 'x_312586_chgimp_assessment'
                                    caption: 'Assessment'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.end_split'
                            position: '14'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'bbfea86640f342d9b2f1a77a65f86576'
                        key: {
                            name: 'x_312586_chgimp_rel_candidate'
                            element: 'validated_on'
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: 'bc3624b2d2434f929e385ac5eeb92039'
                        key: {
                            name: 'x_312586_chgimp_svc_catalog'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'bc50d2534b834577a4c715c83261399b'
                        key: {
                            name: 'x_312586_chgimp_assessment'
                            element: 'trigger_reason'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'bcbcfbd792824d4f90f608f53869efc5'
                        key: {
                            name: 'x_312586_chgimp_svc_catalog'
                            element: 'truncated'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'bd286dd102a34405a32f9874fce9d130'
                        key: {
                            name: 'x_312586_chgimp_assessment'
                            element: 'raw_response'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'bff34abe3bad41a192a3c5b9e065a19c'
                        key: {
                            name: 'x_312586_chgimp_prompt'
                            element: 'notes'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'c04ccb8cb44f43278243c50d767b9aee'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: '216eb0893efd47a4acaf3ecfb2daf867'
                                key: {
                                    name: 'x_312586_chgimp_rel_candidate'
                                    caption: 'Relationship to validate'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'validated_on'
                            position: '10'
                        }
                    },
                    {
                        table: 'sys_hub_step_ext_output'
                        id: 'c09539d14d36473e970d47780d6563c3'
                        key: {
                            model: 'c2134cc10b44413b98b066a3da0db561'
                            element: 'model'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: 'c0ac975253aa45feb51e0eadc9dd0ec8'
                        key: {
                            name: 'x_312586_chgimp_suggestion'
                            element: 'source'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'c124ff3beb6e491ea23cd22b7e111449'
                        key: {
                            sys_ui_section: {
                                id: '0769af5da1c7448abac64c78b9d79fac'
                                key: {
                                    name: 'x_312586_chgimp_suggestion'
                                    caption: 'Impact suggestion'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'source'
                            position: '8'
                        }
                    },
                    {
                        table: 'sys_hub_action_input'
                        id: 'c16b67f52334493987a7265bb1c4dedb'
                        key: {
                            model: '3e5b495bbd424c0294826f3f8d01c811'
                            element: 'ok'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'c183e8b0537f4279a3f8efdeb0454348'
                        key: {
                            name: 'var__m_sys_hub_action_output_e0d552516fbf430288bd60dee4854f2a'
                            element: 'system_prompt'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'c1c52efe99a9444291a2736239544305'
                        key: {
                            name: 'x_312586_chgimp_svc_catalog'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_hub_action_output'
                        id: 'c2824e82842a48f5aecf4e423f1d2fd9'
                        key: {
                            model: '2f8432eaa8fe451e860e724ce1d59d35'
                            element: 'duration_ms'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'c2893792dd3d43c3bc1087c59720048b'
                        key: {
                            name: 'x_312586_chgimp_assessment'
                            element: 'input_hash'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'c3d3dfbe9f694d74a1b398bbeb3f3004'
                        key: {
                            name: 'x_312586_chgimp_rel_candidate'
                            element: 'cmdb_relationship'
                        }
                    },
                    {
                        table: 'sys_hub_action_output'
                        id: 'c4f44f46d10d426a9019822015af05a0'
                        key: {
                            model: '2f8432eaa8fe451e860e724ce1d59d35'
                            element: 'response'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'c5215fc2ed4144599729b7fc609dc7f0'
                        key: {
                            sys_ui_section: {
                                id: '27d432fc38ce452099972e88a2f39dea'
                                key: {
                                    name: 'x_312586_chgimp_svc_catalog'
                                    caption: 'Candidate service catalog'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.end_split'
                            position: '6'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'c5f5fd8d509349a0a88b03daca164695'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: '216eb0893efd47a4acaf3ecfb2daf867'
                                key: {
                                    name: 'x_312586_chgimp_rel_candidate'
                                    caption: 'Relationship to validate'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'last_notified'
                            position: '11'
                        }
                    },
                    {
                        table: 'sys_hub_step_ext_output'
                        id: 'c60fd0c0d7b6446eb2879b33397f6536'
                        key: {
                            model: '7273dc7f3e4849ba9d68b2504cd6dd6a'
                            element: 'payload'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'c6ca6d87b3a84f4fadac972e51abe06a'
                        key: {
                            name: 'change_request'
                            element: 'x_312586_chgimp_cross_team'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'c6d8cbb6160f4d1aa80766cb57e70e73'
                        key: {
                            name: 'x_312586_chgimp_suggestion'
                            element: 'impacted_service'
                        }
                    },
                    {
                        table: 'sys_hub_step_ext_input'
                        id: 'c722f4c2e23942a0817dee8a9f4e22c8'
                        key: {
                            model: '7273dc7f3e4849ba9d68b2504cd6dd6a'
                            element: 'assessment_id'
                        }
                    },
                    {
                        table: 'sys_user_role'
                        id: 'c7ea9b4f445848cab71d0e23ecabb308'
                        key: {
                            name: 'x_312586_chgimp.user'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'c7eb0133782c4af3a59c169586fce6a9'
                        key: {
                            name: 'x_312586_chgimp_rel_candidate'
                            element: 'decision_note'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'c94e3f937f8f42b6aa874fd9d6c255b8'
                        key: {
                            sys_ui_section: {
                                id: '6c0f7924ada448caa442a238cd925788'
                                key: {
                                    name: 'x_312586_chgimp_assessment'
                                    caption: 'Assessment'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'reused_from'
                            position: '13'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'c97497e9a87b43438e5aa8fb9a5ac8f2'
                        key: {
                            name: 'x_312586_chgimp_rel_candidate'
                            element: 'decided_by'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'ca701a66cfea4c80bea2df9adc84fb7f'
                        key: {
                            name: 'x_312586_chgimp_assessment'
                            element: 'force'
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: 'ca8991e6bc8b44b1a74de78325f96867'
                        key: {
                            id: '2f8432eaa8fe451e860e724ce1d59d35'
                            table: 'var__m_sys_hub_action_output_2f8432eaa8fe451e860e724ce1d59d35'
                            field: 'response'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'ca9ce73e660e46cc981d27dfc7a911f5'
                        key: {
                            name: 'x_312586_chgimp_assessment'
                            element: 'classification'
                            value: 'isolated'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'caa8b83442844bb9ae12d23e0d78fc79'
                        key: {
                            name: 'var__m_sys_hub_action_output_2f8432eaa8fe451e860e724ce1d59d35'
                            element: 'ok'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'cb03e4109e7c4ca086b02e6d40237b22'
                        key: {
                            sys_ui_section: {
                                id: '6c0f7924ada448caa442a238cd925788'
                                key: {
                                    name: 'x_312586_chgimp_assessment'
                                    caption: 'Assessment'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'submitter_contradicted'
                            position: '10'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'cc1c46de014f4316b7faaf6bd455ab9c'
                        key: {
                            name: 'x_312586_chgimp_assessment'
                            element: 'plan_flags'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'ccbef95a21cf4bfcacbc47f8ec4d2d55'
                        key: {
                            name: 'var__m_sys_hub_action_input_3e5b495bbd424c0294826f3f8d01c811'
                            element: 'model'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'cd6196badf7246d9a50ffa4564b915e1'
                        key: {
                            name: 'x_312586_chgimp_assessment'
                            element: 'state'
                            value: 'queued'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'cdc2bbab46df4737a39c0cee637c289c'
                        key: {
                            name: 'x_312586_chgimp_svc_catalog'
                            element: 'truncated'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'cf1d1b1727cd45208139978828674338'
                        key: {
                            name: 'var__m_sys_hub_action_output_2f8432eaa8fe451e860e724ce1d59d35'
                            element: 'model'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: 'd00f535688514d0493e4c39ee976ba04'
                        key: {
                            id: '2f8432eaa8fe451e860e724ce1d59d35'
                            table: 'var__m_sys_hub_action_output_2f8432eaa8fe451e860e724ce1d59d35'
                            field: 'provider'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'd0312e5dbbbf4029b27d1deed8ccd2a0'
                        key: {
                            name: 'x_312586_chgimp_assessment'
                            element: 'state'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'd03bc9593fad4f919088212459f40df4'
                        key: {
                            name: 'var__m_sys_hub_action_output_2f8432eaa8fe451e860e724ce1d59d35'
                            element: 'duration_ms'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'd1c8240746dc4c40b37336dbd2f4685d'
                        key: {
                            name: 'x_312586_chgimp_rel_candidate'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_hub_action_output'
                        id: 'd2abe53e13e641eaaf18f09146e5adc2'
                        key: {
                            model: 'e0d552516fbf430288bd60dee4854f2a'
                            element: 'message'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'd2f122f957bb432cbf61f6cf90beed0f'
                        key: {
                            sys_ui_section: {
                                id: '27d432fc38ce452099972e88a2f39dea'
                                key: {
                                    name: 'x_312586_chgimp_svc_catalog'
                                    caption: 'Candidate service catalog'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'name'
                            position: '1'
                        }
                    },
                    {
                        table: 'sys_hub_action_output'
                        id: 'd4e2e22cb220478da5c0de7286d9fe07'
                        key: {
                            model: '2f8432eaa8fe451e860e724ce1d59d35'
                            element: 'error'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'd4f9d076217d480a9291c11e1c782be3'
                        key: {
                            name: 'x_312586_chgimp_assessment'
                            element: 'confidence'
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: 'd51736e094094ed4973474e4f402b6fd'
                        key: {
                            id: 'e0d552516fbf430288bd60dee4854f2a'
                            table: 'var__m_sys_hub_action_output_e0d552516fbf430288bd60dee4854f2a'
                            field: 'payload'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'd51d7cbcc13c45abb5faf3d983d71259'
                        key: {
                            sys_security_acl: 'bfc65928655f44499e71da7404e013b6'
                            sys_user_role: {
                                id: 'e1b8ae4ff07644ce80c948845a6b4e38'
                                key: {
                                    name: 'x_312586_chgimp.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'd5b28f21d4b04efd9caf64768c72109c'
                        key: {
                            name: 'x_312586_chgimp_rel_candidate'
                            element: 'error_message'
                        }
                    },
                    {
                        table: 'sys_hub_action_output'
                        id: 'd611620f86ba4e9385d92a37a2cfbd31'
                        key: {
                            model: '3e5b495bbd424c0294826f3f8d01c811'
                            element: '__action_status__'
                        }
                    },
                    {
                        table: 'sys_hub_step_ext_output'
                        id: 'd6773d29412241578910880075fbbcec'
                        key: {
                            model: '7273dc7f3e4849ba9d68b2504cd6dd6a'
                            element: 'needs_llm'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'd6a0547b41f04837a2e88b6d893ce73a'
                        key: {
                            name: 'x_312586_chgimp_assessment'
                            element: 'classification'
                            value: 'insufficient_detail'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'd6ef2cd0560e46999cd7555bef938140'
                        key: {
                            name: 'x_312586_chgimp_rel_candidate'
                            element: 'child_service'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'd74c4eaf01c247e6bd837eefa0299c01'
                        key: {
                            sys_ui_section: {
                                id: 'aea14af1909f4230bada6ee830ded411'
                                key: {
                                    name: 'x_312586_chgimp_prompt'
                                    caption: 'Prompt'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'system_prompt'
                            position: '5'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'd782505f86e9469384a4fc10fff1e26e'
                        key: {
                            name: 'x_312586_chgimp_prompt'
                            element: 'notes'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'd79cae0486814edfb6cad8e597b158e0'
                        key: {
                            sys_ui_section: {
                                id: '29a311f2fe4e4ae8984d1466eea3364d'
                                key: {
                                    name: 'x_312586_chgimp_suggestion'
                                    caption: 'Trace'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.split'
                            position: '2'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'd86f0b54919d41a696b2aa6044043639'
                        key: {
                            name: 'sysapproval_approver'
                            element: 'x_312586_chgimp_group'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_form_section'
                        id: 'd8d9ed9fe2be4fc5bcdc038544fe8aba'
                        key: {
                            sys_ui_form: {
                                id: '505d95fa3c764f599f8ac1e6dd536876'
                                key: {
                                    name: 'x_312586_chgimp_suggestion'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            sys_ui_section: {
                                id: '0769af5da1c7448abac64c78b9d79fac'
                                key: {
                                    name: 'x_312586_chgimp_suggestion'
                                    caption: 'Impact suggestion'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'd97093a49c1443b29761c032ae50c828'
                        key: {
                            name: 'x_312586_chgimp_assessment'
                            element: 'trigger_reason'
                            value: 'entered_assess'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'db2f64bbb04740f5b0df2cbc4b94f956'
                        key: {
                            name: 'x_312586_chgimp_suggestion'
                            element: 'decided_by'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: 'dbd3a95bfc91423ba4934b2860af3717'
                        key: {
                            id: '2f8432eaa8fe451e860e724ce1d59d35'
                            table: 'var__m_sys_hub_action_output_2f8432eaa8fe451e860e724ce1d59d35'
                            field: 'model'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'dbe45eb59e6d4c4eb5022ef11aa5efe4'
                        key: {
                            name: 'x_312586_chgimp_assessment'
                            element: 'duration_ms'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'dc77fbbf7a134ebf929e2a4db5355da5'
                        key: {
                            sys_ui_section: {
                                id: '0769af5da1c7448abac64c78b9d79fac'
                                key: {
                                    name: 'x_312586_chgimp_suggestion'
                                    caption: 'Impact suggestion'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'impacted_service'
                            position: '3'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'dd0cdc225c7747e3a7f96e2509b13a59'
                        key: {
                            name: 'var__m_sys_hub_action_output_3e5b495bbd424c0294826f3f8d01c811'
                            element: '__dont_treat_as_error__'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'de74cc528b764439b47101b6e651e9d4'
                        key: {
                            document_key: '7273dc7f3e4849ba9d68b2504cd6dd6a'
                            variable: '74315b04b3201300176b051a16a8dc2b'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'ded4340a31d44ec798a685000bb0a9fc'
                        key: {
                            sys_ui_section: {
                                id: '6c0f7924ada448caa442a238cd925788'
                                key: {
                                    name: 'x_312586_chgimp_assessment'
                                    caption: 'Assessment'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'routing'
                            position: '6'
                        }
                    },
                    {
                        table: 'sys_ui_section'
                        id: 'df065a387c544502b74044cd3426814c'
                        key: {
                            name: 'x_312586_chgimp_assessment'
                            caption: 'Audit'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'dfc77296a5684c47ab0e96b200fa2d40'
                        key: {
                            sys_ui_section: {
                                id: 'df065a387c544502b74044cd3426814c'
                                key: {
                                    name: 'x_312586_chgimp_assessment'
                                    caption: 'Audit'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'input_hash'
                            position: '6'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'e0095ca962cc493b9b535b7920330938'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: '29a311f2fe4e4ae8984d1466eea3364d'
                                key: {
                                    name: 'x_312586_chgimp_suggestion'
                                    caption: 'Trace'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'rel_candidate'
                            position: '4'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'e0b89fc1be3a492885bf7a2f8810ae6a'
                        key: {
                            sys_ui_section: {
                                id: '0769af5da1c7448abac64c78b9d79fac'
                                key: {
                                    name: 'x_312586_chgimp_suggestion'
                                    caption: 'Impact suggestion'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'dismiss_reason'
                            position: '13'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'e0bb6aac1b6742f4b5e64e53fce769bc'
                        key: {
                            sys_ui_section: {
                                id: '29a311f2fe4e4ae8984d1466eea3364d'
                                key: {
                                    name: 'x_312586_chgimp_suggestion'
                                    caption: 'Trace'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'assessment'
                            position: '1'
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: 'e1999135508e4a15853e3ac300c7f0f6'
                        key: {
                            id: '2f8432eaa8fe451e860e724ce1d59d35'
                            table: 'var__m_sys_hub_action_output_2f8432eaa8fe451e860e724ce1d59d35'
                            field: 'raw'
                        }
                    },
                    {
                        table: 'sys_user_role'
                        id: 'e1b8ae4ff07644ce80c948845a6b4e38'
                        key: {
                            name: 'x_312586_chgimp.admin'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'e1d0633c18304627bf6f9dfb630a3840'
                        key: {
                            sys_security_acl: 'd8a8168da7d9413bbe7b8f8243b79dc9'
                            sys_user_role: {
                                id: 'e1b8ae4ff07644ce80c948845a6b4e38'
                                key: {
                                    name: 'x_312586_chgimp.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'e1e0a237b5004e6f8d1efdbe987e2c97'
                        key: {
                            name: 'x_312586_chgimp_assessment'
                            element: 'state'
                            value: 'processing'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'e2126e936a5d45399083e7538b44d3f6'
                        key: {
                            sys_ui_section: {
                                id: 'df065a387c544502b74044cd3426814c'
                                key: {
                                    name: 'x_312586_chgimp_assessment'
                                    caption: 'Audit'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'duration_ms'
                            position: '5'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'e258a911c60149fd89d257e8135f8e9b'
                        key: {
                            sys_ui_section: {
                                id: '27d432fc38ce452099972e88a2f39dea'
                                key: {
                                    name: 'x_312586_chgimp_svc_catalog'
                                    caption: 'Candidate service catalog'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'service_count'
                            position: '4'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'e26174a0b2784861bcd3c74bb8d2efed'
                        key: {
                            name: 'x_312586_chgimp_suggestion'
                            element: 'rel_candidate'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'e270bd10d7ab44168c248704a27302a6'
                        key: {
                            name: 'x_312586_chgimp_prompt'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'e2e1d805b4d04c01b069ca65384bf273'
                        key: {
                            sys_security_acl: '21e98a81bf0644e886f964b5a8468ff7'
                            sys_user_role: {
                                id: 'e1b8ae4ff07644ce80c948845a6b4e38'
                                key: {
                                    name: 'x_312586_chgimp.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_hub_action_input'
                        id: 'e3191019a3604c739fe51733d3afae3e'
                        key: {
                            model: '3e5b495bbd424c0294826f3f8d01c811'
                            element: 'duration_ms'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'e3637491f6714d98a7c7cff4f5f086b7'
                        key: {
                            sys_ui_section: {
                                id: '6c0f7924ada448caa442a238cd925788'
                                key: {
                                    name: 'x_312586_chgimp_assessment'
                                    caption: 'Assessment'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'classification'
                            position: '4'
                        }
                    },
                    {
                        table: 'sys_hub_action_input'
                        id: 'e4e8ea2edb0147f8b39c5b70000f3df2'
                        key: {
                            model: '2f8432eaa8fe451e860e724ce1d59d35'
                            element: 'payload'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'e4ea0bd40d654caea321b948e5cf505a'
                        key: {
                            name: 'x_312586_chgimp_suggestion'
                            element: 'evidence'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: 'e4fcb9f5373741999967737e9198b2d8'
                        key: {
                            name: 'x_312586_chgimp_assessment'
                            element: 'confidence'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'e566360af35d4411b3cfc527a17b763b'
                        key: {
                            name: 'x_312586_chgimp_suggestion'
                            element: 'state'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'e5a78aefc55c4242b87fa9b696bc13d0'
                        key: {
                            name: 'x_312586_chgimp_suggestion'
                            element: 'support_group'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'e79972f95ccf4d408d1c259f306eb28b'
                        key: {
                            name: 'x_312586_chgimp_assessment'
                            element: 'change'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'e80ada94450a4cd6bbf69d4afe43f93d'
                        key: {
                            sys_security_acl: 'f27dd61cb60c4737b9c769bb7543e3e6'
                            sys_user_role: {
                                id: 'e1b8ae4ff07644ce80c948845a6b4e38'
                                key: {
                                    name: 'x_312586_chgimp.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_hub_step_ext_output'
                        id: 'ea3303746fc948b7b2aaf7598e465a94'
                        key: {
                            model: 'c2134cc10b44413b98b066a3da0db561'
                            element: 'duration_ms'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'eb3e05404e4f4b4e970f98710b2b106a'
                        key: {
                            name: 'x_312586_chgimp_assessment'
                            element: 'routing'
                            value: 'impacted_groups'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'ebb27b611214414692b789ffa555abad'
                        key: {
                            name: 'var__m_sys_hub_action_input_3e5b495bbd424c0294826f3f8d01c811'
                            element: 'provider'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'ec49f5f28b3648ac8b236968aea643e0'
                        key: {
                            sys_ui_section: {
                                id: '216eb0893efd47a4acaf3ecfb2daf867'
                                key: {
                                    name: 'x_312586_chgimp_rel_candidate'
                                    caption: 'Relationship to validate'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'validator'
                            position: '9'
                        }
                    },
                    {
                        table: 'sys_hub_step_ext_input'
                        id: 'ecd53b081d9747718a599bb98ae605ba'
                        key: {
                            model: '573d354ea45f4ed696fe7ec5cbb8b403'
                            element: 'error'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'ecde1a50204a4d9ba45fe543416b94fd'
                        key: {
                            name: 'var__m_sys_hub_action_input_3e5b495bbd424c0294826f3f8d01c811'
                            element: 'response'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'ed00028a24da48c5813f044ff1f21b27'
                        key: {
                            name: 'x_312586_chgimp_assessment'
                            element: 'primary_service_source'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'ed5b51f967ee4dfbbb60cfd8cf0bc63f'
                        key: {
                            name: 'x_312586_chgimp_rel_candidate'
                            element: 'validated_on'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'ed7576e442a142e19b96a167b7fa1bbd'
                        key: {
                            sys_ui_section: {
                                id: '27d432fc38ce452099972e88a2f39dea'
                                key: {
                                    name: 'x_312586_chgimp_svc_catalog'
                                    caption: 'Candidate service catalog'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.begin_split'
                            position: '0'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'ed8233110ce14093aa52e44d28e9cf54'
                        key: {
                            name: 'x_312586_chgimp_assessment'
                            element: 'provider'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'efd8bea0efa44b8499e7b105350a4446'
                        key: {
                            sys_ui_section: {
                                id: '27d432fc38ce452099972e88a2f39dea'
                                key: {
                                    name: 'x_312586_chgimp_svc_catalog'
                                    caption: 'Candidate service catalog'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.split'
                            position: '3'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'f09e367bc6ed498699c1ca2117bf6895'
                        key: {
                            name: 'var__m_sys_hub_action_output_3e5b495bbd424c0294826f3f8d01c811'
                            element: '__action_status__'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'f187a51c55324e589d7460d04f6cf3fa'
                        key: {
                            name: 'x_312586_chgimp_suggestion'
                            element: 'dependency_type'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'f1ad4846bd2a4a4ba0afd86970b8f1f9'
                        key: {
                            sys_security_acl: '40bae7a7f4d54d5596ed7aa53e80cfb0'
                            sys_user_role: {
                                id: 'e1b8ae4ff07644ce80c948845a6b4e38'
                                key: {
                                    name: 'x_312586_chgimp.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'f1ea4c1bb8bc48bf839ac3fddf33e217'
                        key: {
                            name: 'x_312586_chgimp_svc_catalog'
                            element: 'service_count'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'f20ec7da7da84e65b8287ede5a334c6d'
                        key: {
                            name: 'x_312586_chgimp_suggestion'
                            element: 'state'
                            value: 'suggested'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: 'f2bfb5aa30e148fdac4ea823eb55eac1'
                        key: {
                            id: '573d354ea45f4ed696fe7ec5cbb8b403'
                            table: 'var__m_sys_hub_step_ext_input_573d354ea45f4ed696fe7ec5cbb8b403'
                            field: 'raw'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'f45d4260923d468db9d908050dd831f8'
                        key: {
                            sys_ui_section: {
                                id: '216eb0893efd47a4acaf3ecfb2daf867'
                                key: {
                                    name: 'x_312586_chgimp_rel_candidate'
                                    caption: 'Relationship to validate'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.end_split'
                            position: '14'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'f484c3dc8c404b17a7d45a8ed5999049'
                        key: {
                            name: 'x_312586_chgimp_rel_candidate'
                            element: 'validator'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'f4952d2b1c5a415aa820dc8f33df9d69'
                        key: {
                            name: 'x_312586_chgimp_rel_candidate'
                            element: 'state'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'f4e8384f5e064aebb8ffe8cdd3daef1f'
                        key: {
                            name: 'x_312586_chgimp_suggestion'
                            element: 'assessment'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'f50f1ce7d9274f2a83bf36b1c31a3fc0'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: '29a311f2fe4e4ae8984d1466eea3364d'
                                key: {
                                    name: 'x_312586_chgimp_suggestion'
                                    caption: 'Trace'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.split'
                            position: '3'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'f57dae48cb5e4329b19191f87bccfe4e'
                        key: {
                            name: 'x_312586_chgimp_assessment'
                            element: 'model'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'f62c1f3f1c7b4d2ba660d19d728acfb6'
                        key: {
                            name: 'x_312586_chgimp_svc_catalog'
                            element: 'query_used'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'f6b5447d02654675acceadd7473b6521'
                        key: {
                            name: 'x_312586_chgimp_suggestion'
                            element: 'change'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'f6cd320ef7ec4c85b13aeb49f7e2602f'
                        key: {
                            sys_ui_section: {
                                id: '216eb0893efd47a4acaf3ecfb2daf867'
                                key: {
                                    name: 'x_312586_chgimp_rel_candidate'
                                    caption: 'Relationship to validate'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'cmdb_relationship'
                            position: '13'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'f6eeac563a9541d89e7a1b1a5cf71e4f'
                        key: {
                            name: 'var__m_sys_hub_action_output_2f8432eaa8fe451e860e724ce1d59d35'
                            element: 'response'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'f7c2660321a045258eb54c3db4d809db'
                        key: {
                            name: 'var__m_sys_hub_action_output_2f8432eaa8fe451e860e724ce1d59d35'
                            element: 'error'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'f8ebe87ffa6b4258bd67cdd1d6685244'
                        key: {
                            name: 'var__m_sys_hub_action_input_3e5b495bbd424c0294826f3f8d01c811'
                            element: 'duration_ms'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: 'f9393d4946fb4684affc1b0f65b6d6c0'
                        key: {
                            name: 'x_312586_chgimp_suggestion'
                            element: 'dependency_type'
                        }
                    },
                    {
                        table: 'sys_hub_step_ext_output'
                        id: 'f99bf097558347c08d6ca7c9081655d6'
                        key: {
                            model: '7273dc7f3e4849ba9d68b2504cd6dd6a'
                            element: 'message'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'fa3f11fea7c7422f853421dcc1f8902f'
                        key: {
                            name: 'x_312586_chgimp_assessment'
                            element: 'primary_service'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'fac7b79da5474d5bb0091e08b06a7123'
                        key: {
                            sys_ui_section: {
                                id: '0769af5da1c7448abac64c78b9d79fac'
                                key: {
                                    name: 'x_312586_chgimp_suggestion'
                                    caption: 'Impact suggestion'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'dependency_type'
                            position: '5'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'fb71a9196b5a4fd6af2a4f2c53d9d0b5'
                        key: {
                            name: 'x_312586_chgimp_assessment'
                            element: 'raw_response'
                        }
                    },
                    {
                        table: 'sys_ui_form_section'
                        id: 'fb8bfd2fe4204adea5d7eaf971a22992'
                        key: {
                            sys_ui_form: {
                                id: '6a9835d5132d47d7b939ac48b1a07536'
                                key: {
                                    name: 'x_312586_chgimp_assessment'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            sys_ui_section: {
                                id: 'df065a387c544502b74044cd3426814c'
                                key: {
                                    name: 'x_312586_chgimp_assessment'
                                    caption: 'Audit'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'fb8f536de9754c83874d7db2e4551d7a'
                        key: {
                            sys_ui_section: {
                                id: '216eb0893efd47a4acaf3ecfb2daf867'
                                key: {
                                    name: 'x_312586_chgimp_rel_candidate'
                                    caption: 'Relationship to validate'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'child_service'
                            position: '3'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'fd22921182894a4fb024209035b0a35a'
                        key: {
                            sys_ui_section: {
                                id: 'df065a387c544502b74044cd3426814c'
                                key: {
                                    name: 'x_312586_chgimp_assessment'
                                    caption: 'Audit'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'request_payload'
                            position: '8'
                        }
                    },
                    {
                        table: 'sys_ui_action_role'
                        id: 'fe449ff6916f4966baf61090be24b2b5'
                        key: {
                            sys_ui_action: 'bc92fb6d03454881a8c261ddaf5f5323'
                            sys_user_role: {
                                id: 'c7ea9b4f445848cab71d0e23ecabb308'
                                key: {
                                    name: 'x_312586_chgimp.user'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_hub_step_ext_output'
                        id: 'ffee135a8a57432f9510c84630f6bdf0'
                        key: {
                            model: '7273dc7f3e4849ba9d68b2504cd6dd6a'
                            element: 'system_prompt'
                        }
                    },
                ]
            }
        }
    }
}
