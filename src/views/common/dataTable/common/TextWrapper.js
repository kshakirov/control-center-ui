import {
    styled
} from '@mui/material/styles';

const TextWrapperComponent = styled('div')(() => ({
    textWrap: 'nowrap',
    overflow: 'hidden',
    textOverflow: 'ellipsis'
}));

export default function TextWrapper({
    title,
    children
}) {
    return <TextWrapperComponent title={title}>{children}</TextWrapperComponent>;
};