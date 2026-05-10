import { Box, Stack } from '@mui/material'
import React from 'react'
import StoryOrReelComponent from './StoryOrReelComponent'
import NewPost from './NewPost'
import Post from './Post'

function MainContent() {
  return (
    <Box sx={{ p: 2, width: '100%', justifyContent: 'center', alignItems: 'center', display: 'flex'}}>
      <Stack direction='column' justifyContent={'center'} spacing={4} sx={{ width: '100%' }}>
          <StoryOrReelComponent />
          <NewPost />
          <Post />
      </Stack>
    </Box>
  )
}

export default MainContent
