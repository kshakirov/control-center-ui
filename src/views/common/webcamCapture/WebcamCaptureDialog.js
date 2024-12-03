import {
    useState,
    useCallback,
    useRef
} from 'react';

import {
    styled
} from '@mui/material/styles';

import {
    Typography,
    Unstable_Grid2 as Grid,
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    Button
} from '@mui/material';

import Webcam from 'react-webcam';

const Image = styled('img')(() => ({
    width: '100%'
}));

export default function WebcamCaptureDialog({
    label = 'Capture',
    onCapture,
    onClose
}) {
    const [result, setResult] = useState(null);

    const webcamRef = useRef(null);

    const capture = useCallback(() => setResult(webcamRef.current.getScreenshot()), []);

    const apply = useCallback(() => (onCapture && result) && onCapture(result), [onCapture, result]);

    return <Dialog open maxWidth="xl" fullWidth onClose={onClose}>
        <DialogTitle>{label}</DialogTitle>
        <DialogContent dividers>
            <Grid container spacing={1}>
                <Grid xs={12} md={6}>
                    <Typography variant="h6">Live</Typography>
                    <Webcam
                        ref={webcamRef}
                        audio={false}
                        screenshotFormat="image/jpeg"
                        width="100%"
                        videoConstraints={{
                            facingMode: 'environment'
                        }} />
                </Grid>
                {result && <Grid xs={12} md={6}>
                    <Typography variant="h6">Preview</Typography>
                    <Image src={result} alt="Preview" />
                </Grid>}
            </Grid>
        </DialogContent>
        <DialogActions>
            <Button
                size="small"
                variant="outlined"
                color="warning"
                onClick={capture}>{label}</Button>
            <Button
                size="small"
                variant="contained"
                color="primary"
                disabled={!result}
                onClick={apply}>Apply</Button>
            <Button
                size="small"
                variant="outlined"
                onClick={onClose}>Cancel</Button>
        </DialogActions>
    </Dialog>;
};