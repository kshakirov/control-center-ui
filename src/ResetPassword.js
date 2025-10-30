import {
	useCallback,
	useEffect,
	useState
} from 'react';

import {
    useNavigate
} from 'react-router-dom';

import {
	Button,
	CircularProgress,
	Container,
	Stack
} from '@mui/material';

import Message, {
	SEVERITY as MESSAGE_SEVERITY
} from './views/common/Message';

import axios from 'axios';

const getToken = () => {
	const url = new URL(window.location?.href);
	return url.searchParams?.get('token');
};

const ResetPassword = () => {
	const [processing, setProcessing] = useState(true);

	const [messageData, setMessageData] = useState(undefined);

	const navigate = useNavigate();

	useEffect(() => {
		const token = getToken();
		if (!token) {
			setProcessing(false);
			setMessageData({
				severity: MESSAGE_SEVERITY.ERROR,
				text: 'Token not provided'
			});
			return;
		}

		axios.post('/auth/authenticate', {
			token
		}).then(({
			data
		}) => {
			localStorage.setItem('token', data.token);
            navigate('/');
		}).catch(error => setMessageData({
			severity: MESSAGE_SEVERITY.ERROR,
			text: error.response?.data?.error || error.message
		})).finally(() => setProcessing(false));
	}, [navigate]);

	const goToLogin = useCallback(() => navigate('/login'), [navigate]);
	const closeMessage = useCallback(() => setMessageData(undefined), []);

    return <>
		<Container maxWidth="xs">
			<Stack spacing={1} marginTop={1} alignItems="center">
				{processing && <CircularProgress />}
				{!processing && <Button
					size="small"
					onClick={goToLogin}
				>Got to login</Button>}
			</Stack>
		</Container>
		<Message
			severity={messageData?.severity}
			text={messageData?.text}
			onClose={closeMessage} />
	</>;
};

export default ResetPassword; 
