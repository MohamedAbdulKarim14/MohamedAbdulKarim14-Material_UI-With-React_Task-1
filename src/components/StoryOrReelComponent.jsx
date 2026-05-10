import Button from '@mui/material/Button';
import {
  Divider,
  ImageList,
  ImageListItem,
  Stack,
  styled,
  ImageListItemBar,
  IconButton,
  Typography,
  useTheme,
} from '@mui/material';
import AddCircleIcon from '@mui/icons-material/AddCircle';
import AutoStoriesIcon from '@mui/icons-material/AutoStories';
import MovieEditIcon from '@mui/icons-material/MovieEdit';
import CustomBox from './CustomBox';

const ImageListStyled = styled(ImageList)(({ theme }) => ({
  width: '100%',
  display: 'flex',
  flexDirection: 'row',
  overflowX: 'auto',
  padding: '20px',
  '&::-webkit-scrollbar': {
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
  scrollbarWidth: 'thin',
  scrollbarColor: `${theme.palette.custom.scrollbarThumb} transparent`,
}));

const NormalStory = styled(ImageListItem)({
  minWidth: '150px',
  '.MuiImageListItem-img': {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    borderRadius: '8px',
  },
});

const ButtonStyled = styled(Button)(({ theme }) => ({
  maxWidth: '30%',
  color: theme.palette.text.primary,
  backgroundColor: 'transparent',
  padding: '10px 0px',
  borderBottom: '2px solid transparent',
  borderRadius: '0px',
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

const itemData = [
  { img: 'public/pic.jpeg', title: 'mohamed elmansy' },
  { img: 'public/pic.jpeg', title: 'mohamed elmansy' },
  { img: 'public/pic.jpeg', title: 'mohamed elmansy' },
  { img: 'public/pic.jpeg', title: 'mohamed elmansy' },
  { img: 'public/pic.jpeg', title: 'mohamed elmansy' },
];

export default function StoryOrReelComponent() {
  const theme = useTheme();

  return (
    <CustomBox>
      <Stack
        direction="row"
        spacing={2}
        sx={{ width: '100%' }}
        justifyContent={'space-evenly'}
      >
        <ButtonStyled
          startIcon={<AutoStoriesIcon />}
          size="small"
          sx={{ width: '100%' }}
        >
          Story
        </ButtonStyled>
        <ButtonStyled
          startIcon={<MovieEditIcon />}
          size="small"
          sx={{ width: '100%' }}
        >
          Reel
        </ButtonStyled>
      </Stack>
      <Divider />
      <ImageListStyled gap={20} rowHeight={250}>
        <NormalStory>
          <img src="public/pic.jpeg" alt="Create New Story" />
          <ImageListItemBar
            sx={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              height: 'auto',
              width: '100%',
              backgroundColor: theme.palette.custom.imageOverlay,
              padding: '8px 0',
            }}
            actionIcon={
              <Stack direction="column" alignItems="center" spacing={0.5}>
                <IconButton
                  sx={{
                    color: 'blue',
                    backgroundColor: '#fff',
                    padding: '0px',
                    fontSize: '40px',
                    '&:hover': { backgroundColor: '#fff' },
                    '&:active': { backgroundColor: '#fff' },
                  }}
                  aria-label="Create Story"
                >
                  <AddCircleIcon sx={{ fontSize: 'inherit' }} />
                </IconButton>
                <Typography
                  variant="caption"
                  sx={{ color: '#fff', fontSize: '0.85rem' }}
                >
                  Create Story
                </Typography>
              </Stack>
            }
          />
        </NormalStory>

        {itemData.map((item, index) => (
          <NormalStory key={index}>
            <img src={item.img} alt={item.title} />
            <ImageListItemBar
              sx={{
                backgroundColor: theme.palette.custom.imageOverlay,
                '& .MuiImageListItemBar-titleWrap': {
                  textAlign: 'center',
                },
                '& .MuiImageListItemBar-title': {
                  fontSize: '0.9rem',
                  fontWeight: 'bold',
                  color: 'white',
                },
              }}
              title={item.title}
              position="bottom"
            />
          </NormalStory>
        ))}
      </ImageListStyled>
    </CustomBox>
  );
}
