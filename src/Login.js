import {
    useCallback,
    useState
} from 'react';

import {
    DialogAuth
} from "@kshakirov/react-mui-auth-page";

import {
    useNavigate
} from 'react-router-dom';

import Message, {
    SEVERITY as MESSAGE_SEVERITY
} from './views/common/Message';

import axios from 'axios';

const MyDialogAuthComponent = () => {
    const [messageData, setMessageData] = useState(undefined);

    const navigate = useNavigate();
    
    const handleSignIn = useCallback(async ({ email, password }) => {
        try {
            const response = await axios.post("/auth/authenticate", {
                login: email,
                password: password
            });

            localStorage.setItem("token", response.data.token);
            navigate("/");
        } catch (error) {
            console.log(error, 'Sign in error');
            navigate("/unauthorized");
        }
    }, [navigate]);

    const handleSignUp = useCallback(async () => {}, []);

    const handleForget = useCallback(async ({ email }) => {
        try {
            const response = await axios.post("/auth/request-password-reset", {
                login: email
            });

            setMessageData({
                severity: MESSAGE_SEVERITY.SUCCESS,
                text: response.data.message
            });
        } catch (error) {
            setMessageData({
                severity: MESSAGE_SEVERITY.ERROR,
                text: error.response?.data?.error || error.message
            });
        }
    }, []);

    const handleClose = useCallback(() => {}, []);

    const handleSocial = {};

	const closeMessage = useCallback(() => setMessageData(undefined), []);

    return <>
        <DialogAuth
            open
            hideTabs
            textFieldVariant="outlined"
            onClose={handleClose}
            handleSignUp={handleSignUp}
            handleForget={handleForget}
            handleSignIn={handleSignIn}
            handleSocial={handleSocial}
        />
        <Message
            severity={messageData?.severity}
            text={messageData?.text}
            onClose={closeMessage} />
    </>;
};

export default MyDialogAuthComponent;
