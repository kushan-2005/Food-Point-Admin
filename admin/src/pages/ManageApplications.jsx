import React, { useState, useEffect } from "react";
import { 
  Typography, Box, Card, Grid, Button, Table, TableBody, TableCell, 
  TableContainer, TableHead, TableRow, Paper, Chip, Stack, CircularProgress
} from "@mui/material";
import { Check as AcceptIcon, Close as RejectIcon, Description as AppIcon } from "@mui/icons-material";
import AdminLayout from "./AdminLayout";

export default function ManageApplications() {
  const [apps, setApps] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchApps = async () => {
    try {
      const res = await fetch("http://localhost:9000/api/applications/all");
      const data = await res.json();
      setApps(data.data || []);
      setLoading(false);
    } catch (error) {
      console.error(error);
      setLoading(false);
    }
  };

  useEffect(() => { fetchApps(); }, []);

  const handleStatus = async (id, status) => {
    try {
      const res = await fetch(`http://localhost:9000/api/applications/update-status/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
      });
      if (res.ok) fetchApps();
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <AdminLayout>
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" fontWeight="bold" sx={{ color: '#f8f9fa' }}>Applications</Typography>
        <Typography variant="body1" sx={{ color: '#94a3b8' }}>Review job/vendor applications</Typography>
      </Box>

      <TableContainer component={Paper} sx={{ bgcolor: '#1e293b', borderRadius: '16px', border: '1px solid rgba(255,255,255,0.05)', backgroundImage: 'none' }}>
        <Table>
          <TableHead>
            <TableRow sx={{ borderBottom: '1.5px solid rgba(255,255,255,0.05)' }}>
              <TableCell sx={{ color: '#94a3b8', fontWeight: 600 }}>APPLICANT</TableCell>
              <TableCell sx={{ color: '#94a3b8', fontWeight: 600 }}>POSITION</TableCell>
              <TableCell sx={{ color: '#94a3b8', fontWeight: 600 }}>APPLIED DATE</TableCell>
              <TableCell sx={{ color: '#94a3b8', fontWeight: 600 }}>STATUS</TableCell>
              <TableCell align="right" sx={{ color: '#94a3b8', fontWeight: 600 }}>ACTIONS</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {loading ? (
              <TableRow><TableCell colSpan={5} align="center" sx={{ py: 5 }}><CircularProgress /></TableCell></TableRow>
            ) : apps.map((app) => (
              <TableRow key={app._id} sx={{ '&:hover': { bgcolor: 'rgba(255,255,255,0.02)' }, borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                <TableCell>
                  <Box>
                    <Typography sx={{ color: '#f8f9fa', fontWeight: 500 }}>{app.name}</Typography>
                    <Typography sx={{ color: '#64748b', fontSize: '0.85rem' }}>{app.email}</Typography>
                  </Box>
                </TableCell>
                <TableCell sx={{ color: '#38bdf8' }}>{app.position}</TableCell>
                <TableCell sx={{ color: '#94a3b8' }}>{new Date(app.appliedAt).toLocaleDateString()}</TableCell>
                <TableCell>
                  <Chip 
                    label={app.status} 
                    size="small"
                    sx={{ 
                      fontWeight: 600, 
                      textTransform: 'uppercase',
                      bgcolor: app.status === 'accepted' ? 'rgba(34, 197, 94, 0.1)' : 
                               app.status === 'rejected' ? 'rgba(239, 68, 68, 0.1)' : 'rgba(234, 179, 8, 0.1)',
                      color: app.status === 'accepted' ? '#22c55e' : 
                             app.status === 'rejected' ? '#ef4444' : '#eab308'
                    }} 
                  />
                </TableCell>
                <TableCell align="right">
                  <Stack direction="row" spacing={1} justifyContent="flex-end">
                    <Button 
                      variant="outlined" 
                      color="success" 
                      onClick={() => handleStatus(app._id, 'accepted')}
                      disabled={app.status === 'accepted'}
                      size="small"
                      startIcon={<AcceptIcon />}
                    >
                      Accept
                    </Button>
                    <Button 
                      variant="outlined" 
                      color="error" 
                      onClick={() => handleStatus(app._id, 'rejected')}
                      disabled={app.status === 'rejected'}
                      size="small"
                      startIcon={<RejectIcon />}
                    >
                      Reject
                    </Button>
                  </Stack>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </AdminLayout>
  );
}