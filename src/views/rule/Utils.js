export function getResourceById(resources, id){
    return resources.find(r=> r.resource.id === id);
}



export default function  Aux(){
    return {

	}
    }
    
    

export function getActionFromFilter(filters){
    if (filters && filters.length > 0){
        return filters[0].action;
    }
    return "";
}

export function getFilterTypeFromFilter(filters){
    if (filters && filters.length > 0){
        return filters[0].type;
    }
    return "";
}

export function getValueFromFilter(filters){
    if (filters && filters.length > 0){
        return filters[0].value;
    }
    return "";
}

export function getFilterByFromFilter(options){
    if(options && options.length > 0){
        return options[0].id;
    }
    return null;
}

export function createFiltersIfVisibleAndEmpty(filters, filterByOptions){
    if(filterByOptions.length > 0 && filters.length === 0){
        return [{
            
            "action": "",
            "type": "",
            "conditions": [],
            "value": "",
            "name": "",
            "parameterId": "",
            "parameterName": "",
            "valueName": ""

        }];
    }
    return filters;
};


export function removeFiltersIfEmpty(data){
    if(data.filters.find(f => f.action !== "")){
        return data;
    }
    data.filters = []
    return data;
}

export function  getAttributesOptionsIfAvailable(ruleData) {
    let rule = ruleData.rule,
	filters = ruleData.filters;
    if(rule && rule.filters && rule.filters.length > 0 && rule.value && filters && filters.length > 0  && filters[0].attributeId   ){
	let url = filters[0].attributeId.values[0].endpoint;
	let property =  filters[0].attributeId.values[0].property;
	let value = rule.value;
	url = url.replace("{" + property + "}", value).replace("/security", "");
	return url;
    }else{
	return false;
    }

}

export function  getAttributesOptionsIfAvailableMod(rule, filters) {
    if(rule && rule.filters && rule.filters.length > 0 && rule.value && filters && filters.length > 0  && filters[0].attributeId   ){
	let url = filters[0].attributeId.values[0].endpoint;
	let property =  filters[0].attributeId.values[0].property;
	let value = rule.value;
	url = url.replace("{" + property + "}", value).replace("/security", "");
	return url;
    }else{
	return false;
    }

}
