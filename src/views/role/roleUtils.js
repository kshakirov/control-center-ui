export function is_empty_rule(prop){
    let {props} = prop;
    if(props && props.ruleData && props.ruleData.rule && props.ruleData.rule.id){
	return false
    }
    return true;
}

export function create_rule(roleData){
    let {operation, resource, rule} = roleData;
    rule.operationId = operation.id;
    let permission = rule.allowed ? 'ALLOW' : 'DENY'
    rule.name = `/${resource.name}/${operation.name}/${permission} ${rule.type}`
    
}
