import {
	useCallback,
	useState
} from 'react';

import {
    useNavigate
} from 'react-router-dom';

import {
	Button,
	Container,
	Stack,
	Typography
} from '@mui/material';

import FormControInput from './views/common/FormControlInput';

import Message, {
	SEVERITY as MESSAGE_SEVERITY
} from './views/common/Message';

import axios from 'axios';

const PASSWORD_VALIDATION_REG_EXP = RegExp('^(?=.*[0-9])(?=.*[a-z])(?=.*[A-Z])(?=.*[`~!@#$%^&*()–_=+\\[{}\\];:\'"|,<.>/?\\\\]).{8,}$');
const validatePassword = password => password?.length > 0 && PASSWORD_VALIDATION_REG_EXP.test(password);

const MustChangePassword = () => {
	const [password, setPassword] = useState('');
	const [confirmPassword, setConfirmPassword] = useState('');

	const [submitting, setSubmitting] = useState(false);
	const [passwordValid, setPasswordValid] = useState(true);
	const [passwordConfirmed, setPasswordConfirmed] = useState(true);

	const [messageData, setMessageData] = useState(undefined);

	const navigate = useNavigate();

	const submit = useCallback(() => {
		const passwordValid = validatePassword(password);
		setPasswordValid(passwordValid);
		if (!passwordValid) {
			return;
		}

		const passwordConfirmed = password === confirmPassword;
		setPasswordConfirmed(passwordConfirmed);
		if (!passwordConfirmed) {
			return;
		}

		setSubmitting(true);

		axios.post('/auth/change-password', {
			password: password,
			confirmation: confirmPassword
		}).then(({
			data
		}) => {
			localStorage.setItem('token', data.token);
            navigate('/');
		}).catch(error => setMessageData({
			severity: MESSAGE_SEVERITY.ERROR,
			text: error.response?.data?.error || error.message
		})).finally(() => setSubmitting(false));
	}, [password, confirmPassword, navigate]);

	const closeMessage = useCallback(() => setMessageData(undefined), []);

    return <>
		<Container maxWidth="xs">
			<Stack spacing={1} marginTop={1}>
				<Typography variant="h6">Set a new password</Typography>
				<FormControInput
					id="password"
					type="password"
					label="Password"
					disabled={submitting}
					value={password}
					error={!passwordValid}
					helper={!passwordValid && 'Password must be at least 8 characters long and contain upper and lower case letters, numbers and special characters `~!@#$%^&*()–_=+[{}];:\'"|,<.>/?\\'}
					onChange={setPassword} />
				<FormControInput
					id="confirm-password"
					type="password"
					label="Confirm password"
					disabled={submitting}
					value={confirmPassword}
					error={!passwordConfirmed}
					helper={!passwordConfirmed && 'Your passwords do not match'}
					onChange={setConfirmPassword} />
				<Button
					size="small"
					variant="contained"
					disabled={submitting}
					onClick={submit}
				>Save password</Button>
			</Stack>
		</Container>
		<Message
			severity={messageData?.severity}
			text={messageData?.text}
			onClose={closeMessage} />
	</>;
};

export default MustChangePassword; 
