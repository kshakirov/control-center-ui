import {
    DialogAuth
} from "react-mui-auth-page";

import {
    useNavigate
} from 'react-router-dom';

import axios from 'axios';

const MyDialogAuthComponent = () => {
    const history = useNavigate();
    
    const handleSignIn = async ({ email, password }) => {
        try {
            const response = await axios.post("/auth/authenticate", {
                login: email,
                password: password
            });

            localStorage.setItem("token", response.data.token);
            history("/");
        } catch (error) {
            console.log(error, 'Sign in error');
            history("/unauthorized");
        }
    };

    const handleSignUp = async ({ email, name, password }) => console.log(email, name, password);

    const handleForget = ({ email }) => console.log(email);

    const handleClose = ({ email }) => console.log(email);

    const handleSocial = {
        Google: () => { },
        Github: () => { },
    };

    return <DialogAuth
        open
        textFieldVariant="outlined"
        onClose={handleClose}
        handleSignUp={handleSignUp}
        handleForget={handleForget}
        handleSignIn={handleSignIn}
        handleSocial={handleSocial}
    />;
};

export default MyDialogAuthComponent;
