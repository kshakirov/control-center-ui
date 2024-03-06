import * as React from 'react';
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import Menu from '@mui/material/Menu';
import MenuIcon from '@mui/icons-material/Menu';
import Container from '@mui/material/Container';
import Avatar from '@mui/material/Avatar';
import Button from '@mui/material/Button';
import Tooltip from '@mui/material/Tooltip';
import MenuItem from '@mui/material/MenuItem';
import AdbIcon from '@mui/icons-material/Adb';
import { Link } from "react-router-dom";
import { useNavigate } from 'react-router-dom'; // version 5.2.0

const settings = ['Profile', 'Account', 'Dashboard', 'Logout'];

export default function ResponsiveAppBar(props) {
    const  [menus,SetMenus] = React.useState(props.menus);
    const [anchorElNav, setAnchorElNav] = React.useState(null);
    const [anchorElUser, setAnchorElUser] = React.useState(null);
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
    
    const handleConsoleLog = (id) => {console.log("Hi" + id)};  
    const handleCloseUserMenu = ( event, key) => {
	if(key==="Logout"){
            localStorage.removeItem("token");
	    history("/login");
	}
	console.log("Settings");
	setAnchorElUser(null);
    };
    function myHandle(){console.log("myHandle")};

    return (
        <AppBar position="static">
          <Container maxWidth="xl">
            <Toolbar disableGutters>
              <AdbIcon sx={{ display: { xs: 'none', md: 'flex' }, mr: 1 }} />
	      <Typography
                variant="h6"
                noWrap
                component={Link}
                to="/"
                sx={{
                    mr: 2,
                    display: { xs: 'none', md: 'flex' },
                    fontFamily: 'monospace',
                    fontWeight: 700,
                    letterSpacing: '.3rem',
                    color: 'inherit',
                    textDecoration: 'none',
                }}
              >
                PIMS
              </Typography>
              <Box sx={{ flexGrow: 1, display: { xs: 'flex', md: 'none' } }}>
                <IconButton
                  size="large"
                  aria-label="account of current user"
                  aria-controls="menu-appbar"
                  aria-haspopup="true"
                  onClick={handleOpenNavMenu}
                  color="inherit"
                >
                  <MenuIcon />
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
                      display: { xs: 'block', md: 'none' },
                  }}
                >
                  {menus.map(m => {
                      if(m.hasOwnProperty('name')){
                          return         <MenuItem key={m.name.toLowerCase() + "m" } > <Typography textAlign="center">{m.name}</Typography> </MenuItem>;
                      }
                      return         <MenuItem key={m.toLowerCase() + "m" } > <Typography textAlign="center">{m}</Typography> </MenuItem>;
                  })}
                </Menu>
              </Box>
              <AdbIcon sx={{ display: { xs: 'flex', md: 'none' }, mr: 1 }} />
              <Typography
                variant="h5"
                noWrap
                component="a"
                href="/"
                sx={{
                    mr: 2,
                    display: { xs: 'flex', md: 'none' },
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
              <Box sx={{ flexGrow: 1, display: { xs: 'none', md: 'flex' } }}>
                {
                    menus.map(m =>
                              {
                                  if(m.hasOwnProperty('url')){
                                      return         <Link to={"/" + m.url} style={{ textDecoration: 'none' }} key={ m.name}><Button  key={m.name}  sx={{ my: 2, color: 'white', display: 'block' }}>{m.name}</Button></Link> ;
                                  }
                                  return         <Link to={"/" + m.toLowerCase()} style={{ textDecoration: 'none' }} key={ m.toLowerCase()}><Button  key={m.toLowerCase()}  sx={{ my: 2, color: 'white', display: 'block' }}>{m}</Button></Link> }
                             )}
                             
              </Box>

	      <Box sx={{ flexGrow: 0 }}>
                <Tooltip title="Open settings">
                  <IconButton onClick={handleOpenUserMenu} sx={{ p: 0 }}>
                    <Avatar alt="Shakirov"  />
                  </IconButton>
                </Tooltip>
                <Menu
                  sx={{ mt: '45px' }}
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
//export default ResponsiveAppBar;
