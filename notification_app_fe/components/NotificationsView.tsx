'use client';

import React, { useState, useEffect, useMemo } from 'react';
import { 
  Box, Typography, Select, MenuItem, FormControl, InputLabel, 
  CircularProgress, Alert, Stack, Pagination, SelectChangeEvent 
} from '@mui/material';
import { fetchNotificationsAPI, Log } from '../services/api';
import { Notification } from '../types';
import NotificationCard from './NotificationCard';
import { useViewed } from '../utils/storage';

interface Props {
  token: string;
  isPriorityMode?: boolean;
}

const PRIORITY_ORDER: Record<string, number> = { 'Placement': 3, 'Result': 2, 'Event': 1 };

export default function NotificationsView({ token, isPriorityMode = false }: Props) {
  const [data, setData] = useState<Notification[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [filters, setFilters] = useState({ type: 'All', page: 1, limit: 10, topN: 5 });
  const { isViewed, markViewed } = useViewed();

  const fetchData = async () => {
    setLoading(true);
    setError(null);
    try {
      const logMsg = isPriorityMode ? 'Fetching for priority ranking' : `Fetching: p=${filters.page}, l=${filters.limit}, t=${filters.type}`;
      await Log('frontend', 'info', 'api', logMsg, token);
      
      const res = await fetchNotificationsAPI(token, isPriorityMode ? 1 : filters.page, isPriorityMode ? 100 : filters.limit, filters.type);
      setData(res || []);
    } catch (err: any) {
      setError(err.message);
      Log('frontend', 'error', 'api', `Fetch error: ${err.message}`, token);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchData(); }, [filters.page, filters.limit, filters.type]);

  const displayData = useMemo(() => {
    if (!isPriorityMode) return data;
    return [...data].sort((a, b) => {
      const diff = (PRIORITY_ORDER[b.Type] || 0) - (PRIORITY_ORDER[a.Type] || 0);
      return diff !== 0 ? diff : new Date(b.Timestamp).getTime() - new Date(a.Timestamp).getTime();
    }).slice(0, filters.topN);
  }, [data, isPriorityMode, filters.topN]);

  return (
    <Box>
      <Stack direction="row" justifyContent="space-between" alignItems="center" mb={3} spacing={2}>
        <Typography variant="h5" fontWeight="bold">{isPriorityMode ? 'Priority Ranking' : 'All Notifications'}</Typography>
        <Stack direction="row" spacing={1}>
          {!isPriorityMode ? (
            <>
              <FormControl size="small" sx={{ minWidth: 110 }}>
                <InputLabel>Type</InputLabel>
                <Select value={filters.type} label="Type" onChange={(e) => setFilters({ ...filters, type: e.target.value, page: 1 })}>
                  <MenuItem value="All">All</MenuItem>
                  <MenuItem value="Event">Event</MenuItem>
                  <MenuItem value="Result">Result</MenuItem>
                  <MenuItem value="Placement">Placement</MenuItem>
                </Select>
              </FormControl>
              <FormControl size="small" sx={{ minWidth: 80 }}>
                <InputLabel>Limit</InputLabel>
                <Select value={filters.limit.toString()} label="Limit" onChange={(e) => setFilters({ ...filters, limit: Number(e.target.value), page: 1 })}>
                  {[5, 10, 20, 50].map(v => <MenuItem key={v} value={v.toString()}>{v}</MenuItem>)}
                </Select>
              </FormControl>
            </>
          ) : (
            <FormControl size="small" sx={{ minWidth: 120 }}>
              <InputLabel>Show Top N</InputLabel>
              <Select value={filters.topN.toString()} label="Show Top N" onChange={(e) => setFilters({ ...filters, topN: Number(e.target.value) })}>
                {[5, 10, 15, 20].map(v => <MenuItem key={v} value={v.toString()}>Top {v}</MenuItem>)}
              </Select>
            </FormControl>
          )}
        </Stack>
      </Stack>

      {loading ? <Box display="flex" justifyContent="center" py={8}><CircularProgress /></Box> :
       error ? <Alert severity="error">{error}</Alert> :
       displayData.length === 0 ? <Typography align="center" py={8} color="textSecondary">No notifications found.</Typography> :
       <Box>
         {displayData.map(n => (
           <NotificationCard key={n.ID} notification={n} isViewed={isViewed(n.ID)} onClick={markViewed} />
         ))}
         {!isPriorityMode && (
           <Box display="flex" justifyContent="center" mt={4}>
             <Pagination count={10} page={filters.page} onChange={(_, v) => setFilters({ ...filters, page: v })} color="primary" />
           </Box>
         )}
       </Box>}
    </Box>
  );
}
