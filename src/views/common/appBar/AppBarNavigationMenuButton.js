import {
    styled
} from '@mui/material/styles';

import {
    Button,
    Typography
} from '@mui/material';

import ArrowForwardIosIcon from '@mui/icons-material/ArrowForwardIos';

import {
    Link,
    useNavigate
} from "react-router-dom";

const MenuButton = styled(Button)(() => ({
    display: 'flex',
    textAlign: 'left',
    justifyContent: 'space-between',
    alignItems: 'center',
    width: '100%'
}));

export default function AppBarNavigationMenuButton({
    variant = 'body1',
    url,
    label,
    active = false,
    onMouseOver
}) {
    const navigate = useNavigate();

    return <MenuButton
        component={Link}
        to={url}
        onClick={() => navigate(url)}
        onMouseOver={onMouseOver}
    >
        <Typography variant={variant}>{label}</Typography>
        {active && <ArrowForwardIosIcon fontSize="small" />}
    </MenuButton>;
};