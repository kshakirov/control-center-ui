export function is_empty_rule(prop){
    let {props} = prop;
    if(props && props.ruleData && props.ruleData.rule && props.ruleData.rule.id){
	return false
    }
    return true;
}

export function create_rule(roleData, role){
    let {operation, resource, rule} = roleData;
    rule.operationId = operation.id;
    rule.roleId = role.id;
    let permission = rule.allowed ? 'ALLOW' : 'DENY'
    rule.name = `${role.name}/${resource.name}/${operation.name}/${permission} ${rule.type}`
    rule.hasFilters = rule.hasFilters ? rule.hasFilters : false
    
}
