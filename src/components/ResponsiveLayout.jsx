import React, { useState } from 'react';
import { Box, Drawer, Toolbar, useTheme } from '@mui/material';
import AppBarComponent from './AppBarComponent';
import DrawerContent from './DrawerContent';
import ContactsColumn from './ContactsColumn';

function ResponsiveLayout({ children }) {
  const theme = useTheme();
  const leftDrawerWidth = 240;
  const rightDrawerWidth = 300;
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  const scrollbarStyles = {
    '&::-webkit-scrollbar': {
      width: '8px',
      height: '8px',
    },
    '&::-webkit-scrollbar-track': {
      backgroundColor: 'transparent',
      borderRadius: '4px',
    },
    '&::-webkit-scrollbar-thumb': {
      backgroundColor: '#888',
      borderRadius: '4px',
      '&:hover': {
        backgroundColor: '#555',
      },
    },
  };

  return (
    <Box
      sx={{
        display: 'flex',
        height: '100vh',
        backgroundColor: theme.palette.background.default,
      }}
    >
      <AppBarComponent
        leftDrawerWidth={leftDrawerWidth}
        rightDrawerWidth={rightDrawerWidth}
        handleDrawerToggle={handleDrawerToggle}
      />

      <Box
        component="nav"
        sx={{ width: { lg: leftDrawerWidth }, flexShrink: { lg: 0 } }}
      >
        <Drawer
          variant="temporary"
          open={mobileOpen}
          onClose={handleDrawerToggle}
          ModalProps={{ keepMounted: true }}
          sx={{
            display: { xs: 'block', lg: 'none' },
            '& .MuiDrawer-paper': {
              boxSizing: 'border-box',
              width: leftDrawerWidth,
              backgroundColor: theme.palette.background.paper,
              ...scrollbarStyles,
            },
          }}
        >
          <DrawerContent />
        </Drawer>
        <Drawer
          variant="permanent"
          sx={{
            display: { xs: 'none', lg: 'block' },
            '& .MuiDrawer-paper': {
              boxSizing: 'border-box',
              width: leftDrawerWidth,
              backgroundColor: theme.palette.background.paper,
              borderRight: `1px solid ${theme.palette.divider}`,
              ...scrollbarStyles,
            },
          }}
          open
        >
          <DrawerContent />
        </Drawer>
      </Box>

      <Box
        component="main"
        sx={{
          flexGrow: 1,
          p: 3,
          overflowY: 'auto',
          backgroundColor: theme.palette.background.default,
          ...scrollbarStyles,
        }}
      >
        <Toolbar />
        {children}
      </Box>

      <Drawer
        variant="permanent"
        anchor="right"
        sx={{
          display: { xs: 'none', lg: 'block' },
          width: rightDrawerWidth,
          flexShrink: 0,
          '& .MuiDrawer-paper': {
            width: rightDrawerWidth,
            boxSizing: 'border-box',
            backgroundColor: theme.palette.background.default,
            borderLeft: `1px solid ${theme.palette.divider}`,
          },
        }}
        open
      >
        <ContactsColumn />
      </Drawer>
    </Box>
  );
}

export default ResponsiveLayout;
