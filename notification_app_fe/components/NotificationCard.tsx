'use client';

import React from 'react';
import { Card, CardContent, Typography, Box, Chip } from '@mui/material';
import { Notification } from '../types';
import NotificationsIcon from '@mui/icons-material/Notifications';
import EventIcon from '@mui/icons-material/Event';
import AssignmentTurnedInIcon from '@mui/icons-material/AssignmentTurnedIn';
import WorkIcon from '@mui/icons-material/Work';

interface Props {
  notification: Notification;
  isViewed: boolean;
  onClick: (id: string) => void;
}


const getTypeIcon = (type: string) => {
  switch (type) {
    case 'Placement': return <WorkIcon fontSize="small" />;
    case 'Result': return <AssignmentTurnedInIcon fontSize="small" />;
    case 'Event': return <EventIcon fontSize="small" />;
    default: return <NotificationsIcon fontSize="small" />;
  }
};

const getTypeColor = (type: string): "info" | "success" | "warning" | "default" => {
  switch (type) {
    case 'Placement': return 'success';
    case 'Result': return 'info';
    case 'Event': return 'warning';
    default: return 'default';
  }
};

export default function NotificationCard({ notification, isViewed, onClick }: Props) {
  return (
    <Card 
      sx={{ 
        mb: 2, 
        cursor: 'pointer',
        transition: '0.3s',
        '&:hover': { boxShadow: 6 },
        borderLeft: isViewed ? 'none' : '4px solid #2196f3',
        bgcolor: isViewed ? 'background.paper' : '#f0f7ff'
      }}
      onClick={() => onClick(notification.ID)}
    >
      <CardContent>
        <Box display="flex" justifyContent="space-between" alignItems="flex-start">
          <Box display="flex" alignItems="center" gap={1}>
            {getTypeIcon(notification.Type)}
            <Typography variant="h6" component="div" sx={{ fontWeight: isViewed ? 400 : 600 }}>
              {notification.Type}
            </Typography>
            {!isViewed && (
              <Chip label="New" color="primary" size="small" sx={{ height: 20 }} />
            )}
          </Box>
          <Typography variant="caption" color="textSecondary">
            {notification.Timestamp}
          </Typography>
        </Box>
        <Typography variant="body1" sx={{ mt: 1 }}>
          {notification.Message}
        </Typography>
      </CardContent>
    </Card>
  );
}
