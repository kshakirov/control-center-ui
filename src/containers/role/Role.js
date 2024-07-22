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
            "name":"Entity",
            "operations":[
                {
                    "id":1,
                    "name":"View/Search ALL",
                    "rule":{
                        "id":76,
                        "name":"ALLOW View/Search ALL"
                    }
                },
                {
                    "id":2,
                    "name":"READ",
                    "rule":{
                        "id":77,
                        "name":"ALLOW READ ALL"
                    }
                }
            ]
        },
        {
            "id":2,
            "name":"SearchFilter",
            "operations":[
                {
                    "id":3,
                    "name":"UPDATE",
                    "rule":{
                        "id":78,
                        "name":"DENY View/Search ALL"
                    }
                },
                {
                    "id":4,
                    "name":"CREATE",
                    "rule":{
                        "id":79,
                        "name":"ALLOW CREATE "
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


