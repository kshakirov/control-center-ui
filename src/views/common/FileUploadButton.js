import {
    forwardRef,
    useRef,
    useMemo,
    useCallback
} from 'react';

import {
    styled
} from '@mui/material/styles';

import {
    Button,
    IconButton,
    SvgIcon
} from '@mui/material';

import CloudUploadIcon from '@mui/icons-material/CloudUpload';

const VisuallyHiddenInput = styled('input')({
    clip: 'rect(0 0 0 0)',
    clipPath: 'inset(50%)',
    height: 1,
    overflow: 'hidden',
    position: 'absolute',
    bottom: 0,
    left: 0,
    whiteSpace: 'nowrap',
    width: 1,
});

const FileUploadButton = forwardRef(({
    disabled = false,
    label = 'Upload file',
    iconComponent = CloudUploadIcon,
    mode = 'full',
    variant = 'text',
    color = 'primary',
    size = 'medium',
    accept = '',
    onSelect = () => {},
    ...otherProps // Tooltip or other wrappers
}, ref) => {
    const fileInputRef = useRef(null);

    const icon = useMemo(() => <SvgIcon
        component={iconComponent}
        fontSize={size} />, [iconComponent, size]);

    const handleButtonClick = useCallback(() => fileInputRef.current.click(), []);

    const handleChange = useCallback(event => {
        if (event.target.files.length > 0) {
            onSelect && onSelect(event.target.files[0]);
            event.target.value = null;
        }
    }, [onSelect]);

    return <>
        {mode === 'full' && <Button
            ref={ref}
            disabled={disabled}
            variant={variant}
            color={color}
            size={size}
            startIcon={icon}
            onClick={handleButtonClick}
            {...otherProps}
        >{label}</Button>}
        {mode === 'icon' && <IconButton
            ref={ref}
            disabled={disabled}
            color={color}
            size={size}
            onClick={handleButtonClick}
            {...otherProps}
        >{icon}</IconButton>}
        {(mode !== 'full' && mode !== 'icon') && <div
            ref={ref}
            {...otherProps}
        >Unsupported mode: {mode}</div>}
        <VisuallyHiddenInput
            type="file"
            ref={fileInputRef}
            accept={accept}
            onChange={handleChange} />
    </>;
});

export default FileUploadButton;