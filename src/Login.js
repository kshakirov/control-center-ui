import React from "react";
import  { useEffect } from "react";
import { DialogAuth } from "react-mui-auth-page";
import axios from 'axios';
import { useNavigate } from 'react-router-dom'; // version 5.2.0



const MyDialogAuthComponent = () => {
    let history = useNavigate();
    const handleSignIn = ({ email, password }) => {
	axios.post("/auth/authenticate", {login: email, password: password})
	    .then(res => {
                localStorage.setItem("token", res.data.token );
                history("/");
	    }).catch(e => {
                console.log(e);
                history("/unauthorized");
                          });
    ; 
 
    };
    const handleSignUp = async ({ email, name, password }) => {
        //    await doSomethingAsyn();
        console.log("handle");
    };
    const handleForget = ({ email }) => {
        console.log({ email });
    };
    const handleClose = ({ email }) => {
        console.log({ email });
    };

    
    const handleSocial = {
        Google: () => {},
        Github: () => {},
    };

    return (
	<div>
          <DialogAuth
            open={true}
            textFieldVariant="outlined"
            onClose={handleClose}
            handleSignUp={handleSignUp}
            handleForget={handleForget}
            handleSignIn={handleSignIn}
            handleSocial={handleSocial}
	  />
	</div>
    );
};

export default MyDialogAuthComponent;
