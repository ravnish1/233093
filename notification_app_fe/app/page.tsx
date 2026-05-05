'use client';

import { useAuth } from '../services/auth';
import SetupForm from '../components/SetupForm';
import Dashboard from '../components/Dashboard';
import { Box, CircularProgress, Typography } from '@mui/material';

export default function Home() {
  const { token, isInitializing } = useAuth();

  if (isInitializing) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="100vh">
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Box>
      {!token ? <SetupForm /> : <Dashboard />}
    </Box>
  );
}
