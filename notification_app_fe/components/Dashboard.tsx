'use client';

import React, { useState } from 'react';
import { 
  Box, 
  Container, 
  AppBar, 
  Toolbar, 
  Typography, 
  Button, 
  Tabs, 
  Tab,
  Paper
} from '@mui/material';
import { useAuth } from '../services/auth';
import NotificationsView from './NotificationsView';
import ExitToAppIcon from '@mui/icons-material/ExitToApp';

export default function Dashboard() {
  const { token, logout } = useAuth();
  const [activeTab, setActiveTab] = useState(0);

  if (!token) return null;

  return (
    <Box sx={{ flexGrow: 1, bgcolor: 'background.default', minHeight: '100vh' }}>
      <AppBar position="static" elevation={0} sx={{ bgcolor: 'white', color: 'text.primary', borderBottom: '1px solid #e0e0e0' }}>
        <Container maxWidth="lg">
          <Toolbar disableGutters>
            <Typography variant="h6" component="div" sx={{ flexGrow: 1, fontWeight: 'bold', color: 'primary.main' }}>
              NotifyMe
            </Typography>
            <Button color="inherit" onClick={logout} startIcon={<ExitToAppIcon />} sx={{ color: 'text.secondary' }}>
              Logout
            </Button>
          </Toolbar>
        </Container>
      </AppBar>

      <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
        <Tabs value={activeTab} onChange={(_, v) => setActiveTab(v)} sx={{ mb: 3 }}>
          <Tab label="All Notifications" />
          <Tab label="Priority Ranking" />
        </Tabs>

        {activeTab === 0 ? <NotificationsView token={token} /> : <NotificationsView token={token} isPriorityMode />}
      </Container>
    </Box>
  );
}

