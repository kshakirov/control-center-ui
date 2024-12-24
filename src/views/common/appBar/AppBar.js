import {
    useState
} from 'react';

import {
    AppBar as MAppBar,
    Container,
    Box,
    Toolbar,
    Button,
    IconButton,
    Typography,
    Menu,
    MenuItem,
    Avatar,
    Tooltip,
    Stack
} from '@mui/material';

import {
    Link,
    useNavigate
} from "react-router-dom";

import AdbIcon from '@mui/icons-material/Adb';
import AppsIcon from '@mui/icons-material/Apps';
import MenuIcon from '@mui/icons-material/Menu';

import AppBarNavigationMenu from './AppBarNavigationMenu';

const settings = ['Profile', 'Account', 'Dashboard', 'Logout'];

export default function AppBar(props) {
    const [anchorFullMenu, setAnchorFullMenu] = useState(null);
    const [anchorElNav, setAnchorElNav] = useState(null);
    const [anchorElUser, setAnchorElUser] = useState(null);
    
    const history = useNavigate();

    const handleOpenUserMenu = event => setAnchorElUser(event.currentTarget);

    const handleOpenNavMenu = event => setAnchorElNav(event.currentTarget);
    const handleCloseNavMenu = () => setAnchorElNav(null);

    const handleOpenFullMenu = (event) => setAnchorFullMenu(event.currentTarget);
    const handleCloseFullMenu = () => setAnchorFullMenu(null);

    const handleCloseUserMenu = (event, key) => {
        if (key === "Logout") {
            localStorage.removeItem("token");
            history("/login");
        }
        console.log("Settings");
        setAnchorElUser(null);
    };

    return <MAppBar position="static">
        <Container maxWidth={false}>
            <Toolbar disableGutters>
                <Stack direction={"row"} alignItems={"center"} onClick={handleOpenFullMenu}
                        sx={{cursor: 'pointer'}}>
                    <AppsIcon sx={{display: {xs: 'none', md: 'flex'}, mr: 1}}/>
                    <Typography
                        variant="h6"
                        noWrap
                        sx={{
                            mr: 2,
                            display: {xs: 'none', md: 'flex'},
                            fontFamily: 'monospace',
                            fontWeight: 700,
                            letterSpacing: '.3rem',
                            color: 'inherit',
                            textDecoration: 'none',
                        }}
                    >
                        PIMS
                    </Typography>
                </Stack>
                <AppBarNavigationMenu
                    open={!!anchorFullMenu}
                    anchorEl={anchorFullMenu}
                    menu={props.menu}
                    onClose={handleCloseFullMenu}
                />
                <Box sx={{flexGrow: 1, display: {xs: 'flex', md: 'none'}}}>
                    <IconButton
                        size="large"
                        aria-label="account of current user"
                        aria-controls="menu-appbar"
                        aria-haspopup="true"
                        onClick={handleOpenNavMenu}
                        color="inherit"
                    >
                        <MenuIcon/>
                    </IconButton>
                    <Menu
                        id="menu-appbar"
                        anchorEl={anchorElNav}
                        anchorOrigin={{
                            vertical: 'bottom',
                            horizontal: 'left',
                        }}
                        keepMounted
                        transformOrigin={{
                            vertical: 'top',
                            horizontal: 'left',
                        }}
                        open={Boolean(anchorElNav)}
                        onClose={handleCloseNavMenu}
                        sx={{
                            display: {xs: 'block', md: 'none'},
                        }}
                    >
                        {props.menu?.children?.map(m => {
                            return <MenuItem
                                key={m.name.toLowerCase() + "m"}
                                onClick={() => history(m.url)}>
                                <Typography
                                    textAlign="center">
                                    {m.name}
                                </Typography>
                            </MenuItem>;
                        })}
                    </Menu>
                </Box>
                <AdbIcon sx={{display: {xs: 'flex', md: 'none'}, mr: 1}}/>
                <Typography
                    variant="h5"
                    noWrap
                    component="a"
                    href="/"
                    sx={{
                        mr: 2,
                        display: {xs: 'flex', md: 'none'},
                        flexGrow: 1,
                        fontFamily: 'monospace',
                        fontWeight: 700,
                        letterSpacing: '.3rem',
                        color: 'inherit',
                        textDecoration: 'none',
                    }}
                >
                    PIMS
                </Typography>
                <Box sx={{flexGrow: 1, display: {xs: 'none', md: 'flex'}}}>
                    {
                        props.menu?.children?.map(m => {
                                if (m.hasOwnProperty('url')) {
                                    return <Link to={m.url} style={{textDecoration: 'none'}} key={m.name}>
                                        <Button
                                            key={m.name}
                                            sx={{my: 2, color: 'white', display: 'block'}}>{m.name}
                                        </Button>
                                    </Link>;
                                }
                                return <Link to={"/" + m.toLowerCase()} style={{textDecoration: 'none'}}
                                                key={m.toLowerCase()}>
                                    <Button key={m.toLowerCase()} sx={{
                                        my: 2,
                                        color: 'white',
                                        display: 'block'
                                    }}>{m}
                                    </Button>
                                </Link>
                            }
                        )}

                </Box>

                <Box sx={{flexGrow: 0}}>
                    <Tooltip title="Open settings">
                        <IconButton onClick={handleOpenUserMenu} sx={{p: 0}}>
                            <Avatar alt="Shakirov"/>
                        </IconButton>
                    </Tooltip>
                    <Menu
                        sx={{mt: '45px'}}
                        id="menu-appbar"
                        anchorEl={anchorElUser}
                        anchorOrigin={{
                            vertical: 'top',
                            horizontal: 'right',
                        }}
                        keepMounted
                        transformOrigin={{
                            vertical: 'top',
                            horizontal: 'right',
                        }}
                        open={Boolean(anchorElUser)}
                        onClose={handleCloseUserMenu}
                    >
                        {settings.map((setting) => (
                            <MenuItem key={setting} onClick={e => handleCloseUserMenu(e, setting)}>
                                <Typography textAlign="center">{setting}</Typography>
                            </MenuItem>
                        ))}
                    </Menu>
                </Box>
            </Toolbar>
        </Container>
    </MAppBar>;
}