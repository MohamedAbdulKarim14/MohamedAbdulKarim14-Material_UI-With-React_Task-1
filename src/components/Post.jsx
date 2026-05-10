import CustomBox from './CustomBox';
import {
  ListItem,
  ListItemText,
  Typography,
  Avatar,
  Stack,
  Box,
  useTheme,
} from '@mui/material';
import { Public } from '@mui/icons-material';

function Post() {
  const theme = useTheme();

  return (
    <CustomBox>
      <ListItem>
        <Avatar
          sx={{
            backgroundColor: theme.palette.custom.avatarBackground,
            fontSize: '12px',
            color: 'white',
            padding: '0px',
            mr: '10px',
            borderRadius: '50%',
            width: '60px',
            height: '60px',
          }}
        >
          <img
            src="public/pic.jpeg"
            alt="profile"
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
        </Avatar>
        <ListItemText
          primary="mohamed elmansy"
          secondary={
            <Stack direction="row" spacing={1} alignItems="center">
              <span>1h</span> <span>.</span>{' '}
              <span>
                <Public sx={{ fontSize: '16px', marginTop: '5px' }} />{' '}
              </span>
            </Stack>
          }
        />
      </ListItem>
      <Typography variant="body1" textAlign={'left'} padding={'20px'}>
        lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec auctor,
        nisl eget
      </Typography>
      <Box sx={{ width: '100%', height: '100%', objectFit: 'cover' }}>
        <img
          src="public/pic.jpeg"
          alt="post"
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
      </Box>
    </CustomBox>
  );
}

export default Post;
