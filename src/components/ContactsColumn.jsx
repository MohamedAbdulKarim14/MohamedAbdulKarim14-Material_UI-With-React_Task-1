import {
  Announcement,
  Search,
  Settings,
  VideoCameraBack,
  CakeSharp,
  Person,
} from '@mui/icons-material';
import {
  Stack,
  Box,
  Typography,
  List,
  ListItem,
  ListItemButton,
  ListItemAvatar,
  ListItemText,
  Avatar,
  IconButton,
  Badge,
  useTheme,
} from '@mui/material';
import { styled } from '@mui/material/styles';

const CustomBox = styled(Box)(({ theme }) => ({
  backgroundColor: theme.palette.background.paper,
  borderRadius: '8px',
  padding: '16px',
}));

const CustomTitle = styled(Typography)(({ theme }) => ({
  color: theme.palette.text.secondary,
  fontSize: '12px',
  fontWeight: 'bold',
}));

const CustomListItem = styled(ListItem)({
  padding: '0px',
});

const ContactListItemButton = styled(ListItemButton)(({ theme }) => ({
  padding: '8px',
  gap: '5px',
  borderRadius: '8px',
  '&:hover': {
    backgroundColor: theme.palette.action.hover,
  },
}));

const CustomListItemButton = styled(ListItemButton)(({ theme }) => ({
  padding: '0px',
  '.MuiListItemText-primary': {
    color: theme.palette.text.primary,
    fontWeight: '500',
    fontSize: '14px',
  },
  '.MuiListItemText-secondary': {
    color: theme.palette.text.secondary,
    fontSize: '12px',
  },
  '&:hover': {
    backgroundColor: 'transparent',
  },
}));

const CustomIconButton = styled(IconButton)(({ theme }) => ({
  padding: '8px',
  margin: '0px !important',
  '.MuiSvgIcon-root': {
    color: theme.palette.text.primary,
    fontSize: '20px',
  },
}));

function ContactsColumn() {
  const theme = useTheme();

  const contacts = [
    { name: 'mohamed elmansy' },
    { name: 'mohamed elmansy' },
    { name: 'mohamed elmansy' },
    { name: 'mohamed elmansy' },
    { name: ' mohamed elmansy' },
    { name: 'mohamed elmansy' },
    { name: 'mohamed elmansy' },
    { name: 'mohamed elmansy' },
    { name: 'mohamed elmansy' },
    { name: 'mohamed elmansy' },
  ];

  return (
    <Box
      sx={{
        p: 2,
        pt: 10,
        backgroundColor: theme.palette.background.default,
        height: '100vh',
        overflowY: 'auto',
        '&::-webkit-scrollbar': {
          width: '8px',
          height: '8px',
        },
        '&::-webkit-scrollbar-track': {
          backgroundColor: 'transparent',
          borderRadius: '4px',
        },
        '&::-webkit-scrollbar-thumb': {
          backgroundColor: theme.palette.custom.scrollbarThumb,
          borderRadius: '4px',
          '&:hover': {
            backgroundColor: theme.palette.custom.scrollbarThumbHover,
          },
        },
      }}
    >
      <Stack direction="column" spacing={2}>
        <CustomBox>
          <CustomTitle variant="h6" gutterBottom>
            Your Pages and Profiles
          </CustomTitle>
          <CustomListItem>
            <CustomListItemButton>
              <ListItemAvatar>
                <Avatar
                  sx={{
                    bgcolor: theme.palette.custom.avatarBackground,
                    fontSize: '12px',
                    color: 'white',
                    fontStyle: 'italic',
                  }}
                >
                  mohamed
                </Avatar>
              </ListItemAvatar>
              <ListItemText primary="No zero day" secondary="mohamed elmansy" />
              <CustomIconButton>
                <Announcement />
              </CustomIconButton>
            </CustomListItemButton>
          </CustomListItem>
        </CustomBox>
        <CustomBox>
          <CustomTitle variant="h6" gutterBottom>
            Birthdays
          </CustomTitle>
          <CustomListItem>
            <CustomListItemButton>
              <ListItemAvatar sx={{ minWidth: '40px' }}>
                <CakeSharp
                  fontSize="large"
                  sx={{ color: theme.palette.text.secondary }}
                />
              </ListItemAvatar>
              <ListItemText primary="mohamed elmansy" />
            </CustomListItemButton>
          </CustomListItem>
        </CustomBox>
        <CustomBox>
          <Stack
            direction="row"
            alignItems={'center'}
            justifyContent={'space-between'}
          >
            <CustomTitle variant="h6" gutterBottom>
              Contacts
            </CustomTitle>
            <Stack
              direction="row"
              spacing={1}
              alignItems={'center'}
              justifyContent={'center'}
            >
              <CustomIconButton>
                <VideoCameraBack />
              </CustomIconButton>
              <CustomIconButton>
                <Search />
              </CustomIconButton>
              <CustomIconButton>
                <Settings />
              </CustomIconButton>
            </Stack>
          </Stack>
          <List sx={{ width: '100%', maxWidth: 360 }}>
            {contacts.map((contact) => (
              <CustomListItem key={contact.name} disablePadding>
                <ContactListItemButton>
                  <ListItemAvatar>
                    <Badge
                      color="success"
                      overlap="circular"
                      variant="dot"
                      anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
                    >
                      <Avatar sx={{ bgcolor: 'primary.main' }}>
                        <Person />
                      </Avatar>
                    </Badge>
                  </ListItemAvatar>
                  <ListItemText
                    primary={contact.name}
                    sx={{ color: theme.palette.text.primary }}
                  />
                </ContactListItemButton>
              </CustomListItem>
            ))}
          </List>
        </CustomBox>
      </Stack>
    </Box>
  );
}

export default ContactsColumn;
