import { useContext } from 'react';
import {
  AppBar,
  IconButton,
  Toolbar,
  Badge,
  Box,
  Avatar,
  Stack,
  InputBase,
  useTheme,
} from '@mui/material';
import { styled } from '@mui/material/styles';
import { ThemeContext } from '../context/ThemeContext';
import NotificationsIcon from '@mui/icons-material/Notifications';
import MenuIcon from '@mui/icons-material/Menu';
import HomeIcon from '@mui/icons-material/Home';
import OndemandVideoIcon from '@mui/icons-material/OndemandVideo';
import VideogameAssetIcon from '@mui/icons-material/VideogameAsset';
import AppsIcon from '@mui/icons-material/Apps';
import MessageIcon from '@mui/icons-material/Message';
import GroupsIcon from '@mui/icons-material/Groups';
import StorefrontIcon from '@mui/icons-material/Storefront';
import Brightness4Icon from '@mui/icons-material/Brightness4';
import Brightness7Icon from '@mui/icons-material/Brightness7';
import { FacebookRounded } from '@mui/icons-material';

const IconButtonBackground = styled(IconButton)(({ theme }) => ({
  padding: '8px',
  borderRadius: '50%',
  marginRight: '8px',
  backgroundColor: theme.palette.action.focus,
  color: theme.palette.text.primary,
  '&:hover': {
    backgroundColor: theme.palette.action.hover,
  },
  '&:active': {
    backgroundColor: theme.palette.action.active,
  },
}));

const IconButtonMain = styled(IconButton)(({ theme }) => ({
  padding: '20px',
  backgroundColor: 'transparent',
  color: theme.palette.text.primary,
  border: 'none',
  borderRadius: '0!important',
  fontWeight: 'bold',
  marginRight: '20px',
  borderBottom: '2px solid transparent',
  '.MuiSvgIcon-root': {
    fontSize: '30px',
  },
  '&:hover': {
    color: theme.palette.primary.main,
    backgroundColor: 'transparent',
    borderBottom: `2px solid ${theme.palette.primary.main}`,
  },
  '&:active': {
    backgroundColor: theme.palette.primary.main,
    borderBottom: `2px solid ${theme.palette.primary.main}`,
  },
}));

function AppBarComponent({
  leftDrawerWidth,
  rightDrawerWidth,
  handleDrawerToggle,
}) {
  const { toggleTheme, isDarkMode } = useContext(ThemeContext);
  const theme = useTheme();

  return (
    <AppBar
      position="fixed"
      sx={{
        backgroundColor: theme.palette.mode === 'dark' ? '#1d1d24' : '#ffffff',
        color: theme.palette.text.primary,
        boxShadow: theme.palette.mode === 'dark' ? 'none' : '0 2px 4px rgba(0, 0, 0, 0.1)',
        borderBottom: `1px solid ${theme.palette.divider}`,
        width: { lg: `calc(100% - ${leftDrawerWidth + rightDrawerWidth}px)` },
        ml: { lg: `${leftDrawerWidth}px` },
        mr: { lg: `${rightDrawerWidth}px` },
        zIndex: (t) => t.zIndex.drawer + 1,
        '& .MuiToolbar-root': { padding: '0px 10px 0px 10px' },
      }}
    >
      <Toolbar>
        <IconButton
          color="inherit"
          aria-label="open drawer"
          edge="start"
          onClick={handleDrawerToggle}
          sx={{ mr: 2, display: { lg: 'none' } }}
        >
          <MenuIcon />
        </IconButton>
        <Stack
          sx={{
            color: theme.palette.text.primary,
            display: { xs: 'none', lg: 'flex' },
            alignItems: 'center',
            justifyContent: 'center',
            flexDirection: 'row',
            gap: 1,
          }}
        >
          <IconButton>
            <FacebookRounded
              sx={{
                color: 'blue',
                backgroundColor: 'white',
                padding: '0px',
                borderRadius: '50%',
                fontSize: '30px',
              }}
            />
          </IconButton>
          <InputBase
            placeholder="Search"
            sx={{
              color: theme.palette.text.primary,
              backgroundColor: theme.palette.mode === 'dark' ? '#2a2a32' : '#f0f0f0',
              borderRadius: '20px',
              padding: '5px',
              fontSize: '12px',
              '& input::placeholder': {
                color: theme.palette.text.disabled,
                opacity: 1,
              },
            }}
          />
        </Stack>
        <Box sx={{ flexGrow: 1 }} />
        <Box sx={{ display: { xs: 'none', md: 'flex' } }}>
          <IconButtonMain>
            <HomeIcon />
          </IconButtonMain>
          <IconButtonMain>
            <OndemandVideoIcon />
          </IconButtonMain>
          <IconButtonMain>
            <StorefrontIcon />
          </IconButtonMain>
          <IconButtonMain>
            <GroupsIcon />
          </IconButtonMain>
          <IconButtonMain>
            <VideogameAssetIcon />
          </IconButtonMain>
        </Box>
        <Box sx={{ flexGrow: 2 }} />
        <Box sx={{ display: { xs: 'none', md: 'flex' } }}>
          <IconButtonBackground
            size="large"
            aria-label="toggle dark mode"
            color="inherit"
            onClick={toggleTheme}
          >
            {isDarkMode ? <Brightness7Icon /> : <Brightness4Icon />}
          </IconButtonBackground>
          <IconButtonBackground
            size="large"
            aria-label="show 4 new mails"
            color="inherit"
          >
            <AppsIcon />
          </IconButtonBackground>
          <IconButtonBackground>
            <MessageIcon />
          </IconButtonBackground>
          <IconButtonBackground
            size="large"
            aria-label="show 17 new notifications"
            color="inherit"
          >
            <Badge badgeContent={17} color="error">
              <NotificationsIcon />
            </Badge>
          </IconButtonBackground>
          <Avatar>
            <img
              src="public/pic.jpeg"
              alt="profile"
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
          </Avatar>
        </Box>
      </Toolbar>
    </AppBar>
  );
}

export default AppBarComponent;
