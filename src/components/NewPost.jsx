import {
  Avatar,
  Box,
  ListItem,
  ListItemText,
  Paper,
  InputBase,
  Button,
  List,
  styled,
  useTheme,
} from '@mui/material';
import { Videocam, Photo } from '@mui/icons-material';
import SentimentSatisfiedAltIcon from '@mui/icons-material/SentimentSatisfiedAlt';
import CustomBox from './CustomBox';

const CustomButton = styled(Button)(({ theme }) => ({
  color: theme.palette.text.primary,
  fontSize: '12px',
  fontWeight: '300',
  '&:hover': {
    backgroundColor: 'transparent',
  },
}));

function NewPost() {
  const theme = useTheme();

  return (
    <CustomBox>
      <ListItem sx={{ padding: '20px' }}>
        <Avatar
          sx={{
            padding: '0px',
            mr: '10px',
            borderRadius: '50%',
            width: '50px',
            height: '50px',
          }}
        >
          <img
            src="public/pic.jpeg"
            alt="profile"
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
        </Avatar>
        <ListItemText>
          <Paper
            component="form"
            sx={{
              p: '2px 4px',
              display: 'flex',
              alignItems: 'center',
              flex: 1,
              borderRadius: '30px',
              backgroundColor: theme.palette.custom.inputBackground,
            }}
          >
            <InputBase
              sx={{ ml: 1, flex: 1, color: theme.palette.text.primary }}
              placeholder="What's on your mind?"
              inputProps={{ 'aria-label': 'new post input' }}
            />
          </Paper>
        </ListItemText>
      </ListItem>
      <List
        sx={{
          display: 'flex',
          justifyContent: 'space-evenly',
          backgroundColor: theme.palette.custom.inputBackground,
        }}
      >
        <CustomButton
          startIcon={<Videocam sx={{ fontSize: '20px !important' }} />}
          sx={{ color: theme.palette.custom.avatarBackground }}
        >
          Live Video
        </CustomButton>
        <CustomButton
          startIcon={<Photo sx={{ fontSize: '20px !important' }} />}
          sx={{ color: theme.palette.custom.avatarBackground }}
        >
          Photo/Video
        </CustomButton>
        <CustomButton
          startIcon={
            <SentimentSatisfiedAltIcon sx={{ fontSize: '20px !important' }} />
          }
          sx={{ color: theme.palette.custom.avatarBackground }}
        >
          Feeling/Activity
        </CustomButton>
      </List>
    </CustomBox>
  );
}

export default NewPost;
