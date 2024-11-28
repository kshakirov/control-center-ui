import * as React from 'react';
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import Menu from '@mui/material/Menu';
import Container from '@mui/material/Container';
import Avatar from '@mui/material/Avatar';
import Button from '@mui/material/Button';
import Tooltip from '@mui/material/Tooltip';
import MenuItem from '@mui/material/MenuItem';
import AdbIcon from '@mui/icons-material/Adb';
import {Link} from "react-router-dom";
import {useNavigate} from 'react-router-dom';
import {Divider, Popover, Stack} from "@mui/material";
import MENUS from "./navigation/menus";
import {useState} from "react"; // version 5.2.0
import AppsIcon from '@mui/icons-material/Apps';
import MenuIcon from '@mui/icons-material/Menu';
import ArrowForwardIosIcon from '@mui/icons-material/ArrowForwardIos';

const settings = ['Profile', 'Account', 'Dashboard', 'Logout'];

export default function ResponsiveAppBar(props) {
    const [anchorFullMenu, setAnchorFullMenu] = useState(null);
    const [anchorElNav, setAnchorElNav] = useState(null);
    const [anchorElUser, setAnchorElUser] = useState(null);
    let history = useNavigate();

    const handleOpenNavMenu = (event) => {
        setAnchorElNav(event.currentTarget);
    };
    const handleOpenUserMenu = (event) => {
        setAnchorElUser(event.currentTarget);
    };

    const handleCloseNavMenu = () => {
        setAnchorElNav(null);
    };

    const handleOpenFullMenu = (event) => {
        setAnchorFullMenu(event.currentTarget);
    }

    const handleCloseFullMenu = () => {
        setAnchorFullMenu(null);
    }

    const handleCloseUserMenu = (event, key) => {
        if (key === "Logout") {
            localStorage.removeItem("token");
            history("/login");
        }
        console.log("Settings");
        setAnchorElUser(null);
    };

    return (
        <AppBar position="static">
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
                    <PopoverNavigationMenu
                        open={Boolean(anchorFullMenu)}
                        anchorEl={anchorFullMenu}
                        selectedMenu={props.menu}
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
                            {props.menu.children.map(m => {
                                return <MenuItem
                                    key={m.name.toLowerCase() + "m"}
                                    onClick={() => history(`/${m.url}`)}>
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
                            props.menu.children.map(m => {
                                    if (m.hasOwnProperty('url')) {
                                        return <Link to={"/" + m.url} style={{textDecoration: 'none'}} key={m.name}>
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
        </AppBar>
    );
}

function PopoverNavigationMenu(props) {
    const [selectedMenu, setSelectedMenu] = useState(props.selectedMenu);
    const menus = Object.values(MENUS);
    const navigate = useNavigate();

    return (
        <Popover
            id={props.open ? 'simple-popover' : undefined}
            open={props.open}
            anchorEl={props.anchorEl}
            onClose={props.onClose}
            anchorOrigin={{
                vertical: 'bottom',
                horizontal: 'left',
            }}
            transformOrigin={{
                vertical: 'top',
                horizontal: 'left',
            }}
        >
            <Stack direction="row" divider={<Divider orientation="vertical" flexItem />}>
                <Stack spacing={2} direction={"column"} width={200} p={1}>
                    {menus.map(menu => {
                        return <Button
                            // variant={selectedMenu.name === menu.name ? "outlined" : "text"}
                            component={Link}
                            to={"/" + menu.url}
                            key={menu.name}
                            onMouseOver={() => setSelectedMenu(menu)}
                            onClick={() => navigate("/" + menu.url)}
                            sx={{
                                textAlign: 'left',
                                display: 'flex',
                                justifyContent: 'space-between',
                                alignItems: 'center',
                                width: '100%' // Ensure button takes full width
                            }}
                        >
                            <Typography variant={"body1"}>{menu.name}</Typography>
                            {selectedMenu.name === menu.name && <ArrowForwardIosIcon fontSize="small" />}
                        </Button>;
                    })}
                </Stack>
                <Stack spacing={2} direction={"column"} width={200} p={1} sx={{ bgcolor: '#f4f4f4'}}>
                    {selectedMenu.children.map(child => {
                        return <Button
                            component={Link}
                            key={child.name}
                            onClick={() => navigate("/" + child.url)}
                            to={"/" + child.url}
                            sx={{
                                textAlign: 'left',
                                display: 'flex',
                                justifyContent: 'space-between',
                                alignItems: 'center',
                                width: '100%' // Ensure button takes full width
                            }}
                        >
                            <Typography variant={"body2"}>{child.name}</Typography>
                        </Button>;
                    })}
                </Stack>
            </Stack>
        </Popover>
    );
}
