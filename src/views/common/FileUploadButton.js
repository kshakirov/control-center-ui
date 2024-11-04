import {
    useCallback
} from 'react';

import {
    styled
} from '@mui/material/styles';

import {
    Button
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

export default function FileUploadButton({
    disabled = false,
    label = 'Upload file',
    icon = <CloudUploadIcon />,
    variant = 'text',
    size = 'medium',
    accept = '',
    onSelect = () => {}
}) {
    const handleChange = useCallback(event => {
        if (event.target.files.length > 0) {
            onSelect && onSelect(event.target.files[0]);
            event.target.value = null;
        }
    }, [onSelect]);

    return (
        <Button
            component="label"
            role={undefined}
            tabIndex={-1}
            disabled={disabled}
            variant={variant}
            size={size}
            startIcon={icon}
        >
            {label}
            <VisuallyHiddenInput
                type="file"
                accept={accept}
                onChange={handleChange} />
        </Button>
      );
};