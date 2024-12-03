import {
    styled
} from '@mui/material/styles';

import Navigation from "../common/navigation/Navigation";

const ActionsNavigation = styled(Navigation)(({
    // theme
}) => ({
    // position: 'sticky',
    // bottom: theme.spacing(1)
}));
export default function SingleElementActions({
    ...other
}) {
    return <ActionsNavigation {...other} />
};