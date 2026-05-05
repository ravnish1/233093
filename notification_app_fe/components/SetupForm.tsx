'use client';

import React, { useState } from 'react';
import { useAuth } from '../services/auth';
import {
  Box,
  Button,
  TextField,
  Typography,
  Paper,
  Container,
  Alert,
  Divider,
  Switch,
  FormControlLabel,
} from '@mui/material';

export default function SetupForm() {
  const { login, isLoading, error } = useAuth();
  const [fallbackMode, setFallbackMode] = useState(false);
  
  const [formData, setFormData] = useState({
    email: '',
    name: '',
    mobileNo: '',
    githubUsername: '',
    rollNo: '',
    accessCode: '',
    clientID: '',
    clientSecret: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    login(
      {
        email: formData.email,
        name: formData.name,
        mobileNo: formData.mobileNo,
        githubUsername: formData.githubUsername,
        rollNo: formData.rollNo,
        accessCode: formData.accessCode,
      },
      fallbackMode,
      formData.clientID,
      formData.clientSecret
    );
  };

  return (
    <Container maxWidth="sm">
      <Box sx={{ mt: 8, mb: 4 }}>
        <Paper elevation={3} sx={{ p: 4 }}>
          <Typography variant="h4" gutterBottom align="center" fontWeight="bold">
            App Setup
          </Typography>
          <Typography variant="body2" color="textSecondary" align="center" sx={{ mb: 3 }}>
            Register or authenticate to access the notification dashboard.
          </Typography>

          {error && (
            <Alert severity="error" sx={{ mb: 3 }}>
              {error}
            </Alert>
          )}

          <Box component="form" onSubmit={handleSubmit}>
            <TextField
              fullWidth
              label="Email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              margin="normal"
              required
            />
            <TextField
              fullWidth
              label="Name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              margin="normal"
              required
            />
            <TextField
              fullWidth
              label="Roll Number"
              name="rollNo"
              value={formData.rollNo}
              onChange={handleChange}
              margin="normal"
              required
            />
            <TextField
              fullWidth
              label="Access Code"
              name="accessCode"
              type="password"
              value={formData.accessCode}
              onChange={handleChange}
              margin="normal"
              required
            />

            {!fallbackMode && (
              <>
                <TextField
                  fullWidth
                  label="Mobile Number"
                  name="mobileNo"
                  value={formData.mobileNo}
                  onChange={handleChange}
                  margin="normal"
                  required
                />
                <TextField
                  fullWidth
                  label="GitHub Username"
                  name="githubUsername"
                  value={formData.githubUsername}
                  onChange={handleChange}
                  margin="normal"
                  required
                />
              </>
            )}

            <Box sx={{ mt: 2, mb: 1 }}>
              <FormControlLabel
                control={
                  <Switch
                    checked={fallbackMode}
                    onChange={(e) => setFallbackMode(e.target.checked)}
                    color="primary"
                  />
                }
                label="Already Registered? (Enter Client Credentials)"
              />
            </Box>

            {fallbackMode && (
              <>
                <Divider sx={{ my: 2 }}>Credentials</Divider>
                <TextField
                  fullWidth
                  label="Client ID"
                  name="clientID"
                  value={formData.clientID}
                  onChange={handleChange}
                  margin="normal"
                  required
                />
                <TextField
                  fullWidth
                  label="Client Secret"
                  name="clientSecret"
                  type="password"
                  value={formData.clientSecret}
                  onChange={handleChange}
                  margin="normal"
                  required
                />
              </>
            )}

            <Button
              fullWidth
              type="submit"
              variant="contained"
              size="large"
              disabled={isLoading}
              sx={{ mt: 3 }}
            >
              {isLoading ? 'Processing...' : fallbackMode ? 'Authenticate' : 'Register & Setup'}
            </Button>
          </Box>
        </Paper>
      </Box>
    </Container>
  );
}
