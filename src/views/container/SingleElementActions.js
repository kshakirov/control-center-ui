import {
    styled
} from '@mui/material/styles';

import {
    Box
} from '@mui/material';

import Navigation from "../common/navigation/Navigation";

const ActionsBox = styled(Box)(({
    theme
}) => ({
    position: 'sticky',
    bottom: theme.spacing(1),
    zIndex: 10
}));

const ActionsNavigation = styled(Navigation)(({
    theme
}) => ({
    backgroundColor: theme.palette.background.default,
    padding: theme.spacing(1),
    margin: theme.spacing(-1),
}));

export default function SingleElementActions({
    ...other
}) {
    return <ActionsBox>
        <ActionsNavigation {...other} />
    </ActionsBox>;
};