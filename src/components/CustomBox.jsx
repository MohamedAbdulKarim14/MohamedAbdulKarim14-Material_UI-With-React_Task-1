import { styled } from '@mui/material/styles';
import Box from '@mui/material/Box';

const CustomBox = styled(Box)(({ theme }) => ({
  padding: '10px 0px 0px 0px',
  borderRadius: '8px',
  backgroundColor: theme.palette.background.paper,
  width: '100%',
  overflowX: 'auto',
}));

export default CustomBox;
