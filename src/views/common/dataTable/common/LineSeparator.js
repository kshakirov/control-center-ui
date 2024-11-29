import {
    styled
} from '@mui/material/styles';

const LineSeparatorWrapper = styled('div')(({
    theme
}) => ({
    borderTop: `1px solid ${theme.palette.divider}`,
    width: '100%'
}));

export default function LineSeparator({
    children
}) {
    return <LineSeparatorWrapper>{children}</LineSeparatorWrapper>
};