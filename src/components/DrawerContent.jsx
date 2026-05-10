import {
  Divider,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Toolbar,
  Box,
  Avatar,
  Stack,
  InputBase,
  Typography,
  IconButton,
  useTheme,
} from '@mui/material';
import HomeIcon from '@mui/icons-material/Home';
import GroupsIcon from '@mui/icons-material/Groups';
import StorefrontIcon from '@mui/icons-material/Storefront';
import PeopleIcon from '@mui/icons-material/People';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import RestoreIcon from '@mui/icons-material/Restore';
import OndemandVideoIcon from '@mui/icons-material/OndemandVideo';
import { FacebookRounded } from '@mui/icons-material';
import { styled } from '@mui/material/styles';

const CustomListItem = styled(ListItem)({
  padding: '16px 10px',
  alignItems: 'center',
  justifyContent: 'center',
  gap: '10px',
});

const CustomListItemButton = styled(ListItemButton)(({ theme }) => ({
  padding: '0px',
  '.MuiListItemText-primary': {
    color: theme.palette.text.primary,
    fontWeight: '500',
    fontSize: '14px',
  },
  '.MuiListItemIcon-root': {
    color: theme.palette.text.primary,
    minWidth: '32px',
    fontSize: '40px !important',
  },
  '&:hover': {
    backgroundColor: 'transparent',
  },
}));

const CustomTypography = styled(Typography)(({ theme }) => ({
  color: theme.palette.text.secondary,
  fontSize: '10px',
  fontWeight: 'normal',
}));

function DrawerContent() {
  const theme = useTheme();

  const mainNavItems = [
    { text: 'Home', icon: <HomeIcon /> },
    { text: 'Friends', icon: <PeopleIcon /> },
    { text: 'Marketplace', icon: <StorefrontIcon /> },
    { text: 'Most Recent', icon: <RestoreIcon /> },
    { text: 'Groups', icon: <GroupsIcon /> },
    { text: 'Watch', icon: <OndemandVideoIcon /> },
    {
      text: 'See More',
      icon: (
        <IconButton
          sx={{
            padding: '0px',
            backgroundColor: theme.palette.action.selected,
          }}
        >
          <ExpandMoreIcon />
        </IconButton>
      ),
    },
  ];

  const shortcuts = [
    { text: 'mohamed elmansy', icon: 'ME' },
    { text: 'mohamed elmansy', icon: 'WC' },
  ];

  return (
    <Box sx={{ backgroundColor: theme.palette.background.paper }}>
      <Toolbar />
      <Stack
        sx={{
          color: theme.palette.text.primary,
          display: { xs: 'flex', lg: 'none' },
          alignItems: 'center',
          justifyContent: 'center',
          flexDirection: 'row',
          gap: 1,
          padding: '10px 0px',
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
            backgroundColor: theme.palette.custom.inputBackground,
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
      <Divider />
      <List>
        {mainNavItems.map((item) => (
          <CustomListItem key={item.text} disablePadding>
            <CustomListItemButton>
              <ListItemIcon>{item.icon}</ListItemIcon>
              <ListItemText primary={item.text} />
            </CustomListItemButton>
          </CustomListItem>
        ))}
      </List>
      <Divider />
      <List sx={{ width: '100%', maxWidth: 360 }}>
        {shortcuts.map((contact) => (
          <CustomListItem key={contact.text} disablePadding>
            <CustomListItemButton>
              <ListItemIcon>
                <Avatar
                  sx={{
                    bgcolor: theme.palette.action.focus,
                    borderRadius: '5px',
                    color: theme.palette.text.primary,
                    fontWeight: 'bold',
                    mr: 1,
                    fontSize: '12px',
                  }}
                >
                  {contact.icon}
                </Avatar>
              </ListItemIcon>
              <ListItemText primary={contact.text} />
            </CustomListItemButton>
          </CustomListItem>
        ))}
      </List>
      <Box sx={{ flexGrow: 1 }} />
      <Box>
        <Stack
          direction={'row'}
          padding={2}
          alignItems={'center'}
          justifyContent={'flex-start'}
          sx={{ gap: '2px' }}
          flexWrap={'wrap'}
        >
          <CustomTypography>Privacy</CustomTypography>
          <CustomTypography>.</CustomTypography>
          <CustomTypography>Terms</CustomTypography>
          <CustomTypography>.</CustomTypography>
          <CustomTypography>Advertise</CustomTypography>
          <CustomTypography>.</CustomTypography>
          <CustomTypography>Cookies</CustomTypography>
          <CustomTypography>.</CustomTypography>
          <CustomTypography>More</CustomTypography>
          <CustomTypography>Meta © 2026</CustomTypography>
        </Stack>
      </Box>
    </Box>
  );
}

export default DrawerContent;
