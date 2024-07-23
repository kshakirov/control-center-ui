import { useEffect } from "react";
import { useState } from "react";
import * as React from 'react';
import axios from 'axios';
import RoleView from '../../views/role/./Role.js';
import PimsAppBar from '../.././PimsAppBar.js';

function add_fake_rules_data(){
    return [
        {
            "id":1,
            "name":"Search Filter",
            "operations":[
                {
                    "id":1,
                    "name":"View/Search ALL",
                    "ruleData" :{
                        "rule":{
                            "allowed":true,
                            "createdDate":1704885682743,
                            "filters":[
                                
                            ],
                            "hasFilters":false,
                            "id":68,
                            "lastModifiedDate":1704885745718,
                            "name":"ALLOW ALL",
                            "operationId":1,
                            "parameterId":"searchFilterId",
                            "position":0,
                            "roleId":1,
                            "type":"ALL",
                            "version":0

                        },
                        "parameters": [
                            {
                                "id": "searchFilterId",
                                "name": "searchFilterId"
                            }
                        ],
                        "filters": [],
                        "filterByOptions": [],
                        "attributesOptions": [],
                        
                        "resources": [
                            {
                                "id": 7,
                                "name": "Wrapper For Variations Only"
                            },
                            {
                                "id": 8,
                                "name": "woo_parent_id_not_null"
                            }],
                        "operation": {
                            "id": 1,
                            "name": "VIEW ALL / SEARCH"
                        },
                        "resource": {
                            "id": 1,
                            "name": "Search Filter"
                        }
                    }
                },
                {
                    "id":2,
                    "name":"READ",
                    "ruleData":{
                        "rule": {
                            "allowed": true,
                            "createdDate": 1704885707455,
                            "filters": [],
                            "hasFilters": false,
                            "id": 69,
                            "lastModifiedDate": 1704885745717,
                            "name": "ALLOW ALL",
                            "operationId": 2,
                            "parameterId": "searchFilterId",
                            "position": 0,
                            "roleId": 1,
                            "type": "ALL",
                            "version": 0
                        },
                        "parameters": [
                            {
                                "id": "searchFilterId",
                                "name": "searchFilterId"
                            }
                        ],
                        "filters": [],
                        "filterByOptions": [],
                        "attributesOptions": [],
                        
                        "resources": [
                            {
                                "id": 7,
                                "name": "Wrapper For Variations Only"
                            },
                            {
                                "id": 8,
                                "name": "woo_parent_id_not_null"
                            }],
                        "operation": {
                            "id": 2,
                            "name": "READ"
                        },
                        "resource": {
                            "id": 1,
                            "name": "Search Filter"
                        }
                    }
                }
            ]
        },
        {
            "id":2,
            "name":"External systems",
            "operations":[
                {
                    "id":3,
                    "name":"READ EXT SYS",
                    "ruleData" :{
                        "rule":{
                            "allowed": true,
                            "createdDate": 1705663964349,
                            "filters": [],
                            "hasFilters": false,
                            "id": 88,
                            "lastModifiedDate": 1705664264053,
                            "name": "ALLOW ALL",
                            "operationId": 15,
                            "parameterId": "externalSystemId",
                            "position": 0,
                            "roleId": 1,
                            "type": "ALL",
                            "version": 0
                        },
                        "parameters": [
                            {
                                "id": "externalSystemId",
                                "name": "externalSystemId"
                            }
                        ],
                        "filters": [],
                        "filterByOptions": [],
                        "attributesOptions": [],
                        "resources": [
                            {
                                "id": 1,
                                "name": "New Csv/XLS"
                            },
                            {
                                "id": 3,
                                "name": "Old CSV"
                            }],
                        "operation": {
                            "id": 15,
                            "name": "READ"
                        },
                        "resource": {
                            "id": 3,
                            "name": "External System"
                        }
                    }
                },
                {
                    "id":4,
                    "name":"VIEW ALL EXT  SYS ",
                    "ruleData" :{
                        "rule":{
                            "allowed": true,
                            "createdDate": 1705507243674,
                            "filters": [],
                            "hasFilters": false,
                            "id": 86,
                            "lastModifiedDate": 1705664264054,
                            "name": "ALLOW ALL",
                            "operationId": 14,
                            "parameterId": "externalSystemId",
                            "position": 0,
                            "roleId": 1,
                            "type": "ALL",
                            "version": 0
                        },
                        "parameters": [
                            {
                                "id": "externalSystemId",
                                "name": "externalSystemId"
                            }
                        ],
                        "filters": [],
                        "filterByOptions": [],
                        "attributesOptions": [],
                        "resources": [
                            {
                                "id": 1,
                                "name": "New Csv/XLS"
                            },
                            {
                                "id": 3,
                                "name": "Old CSV"
                            }],
                        "operation": {
                            "id": 14,
                            "name": "View ALL"
                        },
                        "resource": {
                            "id": 3,
                            "name": "External System"
                        }
                        
                    }
                }
            ]
        }
    ];
}




const Role = () => {
    const id = (window.location.pathname.split('/')[2]);

    const [state, setState] = useState([[], []]);
    
    useEffect(() => {
        axios.get("/user-management/roles/" + id)
            .then(res => {
                let roleData = res.data;
                let resources = add_fake_rules_data()
                roleData.resources = resources;
                setState(roleData);
            }).catch(e => console.log(e));
    }, [id]);

    return <div >
                <PimsAppBar menus={['Users', 'Groups', 'Roles', 'Resources', "Operations", "Rules"]} />
                <RoleView roleData={state} breadcrumbs={["Roles", id]} />
              </div>;
};

export default Role;


