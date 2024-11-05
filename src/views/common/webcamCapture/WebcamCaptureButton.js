import {
    forwardRef,
    useState,
    useMemo,
    useCallback
} from 'react';

import {
    Button,
    IconButton,
    SvgIcon
} from '@mui/material';

import CameraIcon from '@mui/icons-material/Camera';

import WebcamCaptureDialog from './WebcamCaptureDialog';

const WebcamCaptureButton = forwardRef(({
    disabled = false,
    label = 'Capture',
    iconComponent = CameraIcon,
    mode = 'full',
    variant = 'text',
    color = 'primary',
    size = 'medium',
    onCapture = () => {},
    ...otherProps // Tooltip or other wrappers
}, ref) => {
    const icon = useMemo(() => <SvgIcon
        component={iconComponent}
        fontSize={size} />, [iconComponent, size]);

    const [openDialog, setOpenDialog] = useState(false);

    const startCapture = useCallback(() => setOpenDialog(true), []);

    const handleCaptureResult = useCallback(result => {
        onCapture && onCapture(result);
        setOpenDialog(false);
    }, [onCapture]);

    return <>
        {mode === 'full' && <Button
            ref={ref}
            disabled={disabled}
            variant={variant}
            color={color}
            size={size}
            startIcon={icon}
            onClick={startCapture}
            {...otherProps}
        >{label}</Button>}
        {mode === 'icon' && <IconButton
            ref={ref}
            disabled={disabled}
            color={color}
            size={size}
            onClick={startCapture}
            {...otherProps}
        >{icon}</IconButton>}
        {(mode !== 'full' && mode !== 'icon') && <div
            ref={ref}
            {...otherProps}
        >Unsupported mode: {mode}</div>}
        {openDialog && <WebcamCaptureDialog
            label={label}
            onCapture={handleCaptureResult}
            onClose={() => setOpenDialog(false)} />}
    </>;
});

export default WebcamCaptureButton;