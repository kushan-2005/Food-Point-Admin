import React, { useState, useEffect } from "react";
import { 
  Typography, Box, Table, TableBody, TableCell, TableContainer, 
  TableHead, TableRow, Paper, Avatar, CircularProgress, Chip
} from "@mui/material";
import { Email as EmailIcon, Phone as PhoneIcon } from "@mui/icons-material";
import AdminLayout from "./AdminLayout";

export default function ViewUsers() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const res = await fetch("http://localhost:9000/users/getUser");
        const data = await res.json();
        // Handle both backend versions
        setUsers(data.data || data.users || (Array.isArray(data) ? data : []));
        setLoading(false);
      } catch (error) {
        console.error(error);
        setLoading(false);
      }
    };
    fetchUsers();
  }, []);

  return (
    <AdminLayout>
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" fontWeight="bold" sx={{ color: '#f8f9fa' }}>Platform Users</Typography>
        <Typography variant="body1" sx={{ color: '#94a3b8' }}>Manage your growing community</Typography>
      </Box>

      <TableContainer component={Paper} sx={{ bgcolor: '#1e293b', borderRadius: '16px', border: '1px solid rgba(255,255,255,0.05)', backgroundImage: 'none' }}>
        <Table>
          <TableHead>
            <TableRow sx={{ borderBottom: '1.5px solid rgba(255,255,255,0.05)' }}>
              <TableCell sx={{ color: '#94a3b8', fontWeight: 600 }}>USER</TableCell>
              <TableCell sx={{ color: '#94a3b8', fontWeight: 600 }}>CONTACT</TableCell>
              <TableCell sx={{ color: '#94a3b8', fontWeight: 600 }}>USER ID</TableCell>
              <TableCell align="right" sx={{ color: '#94a3b8', fontWeight: 600 }}>STATUS</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {loading ? (
              <TableRow><TableCell colSpan={4} align="center" sx={{ py: 5 }}><CircularProgress /></TableCell></TableRow>
            ) : users.map((user) => (
              <TableRow key={user._id} sx={{ '&:hover': { bgcolor: 'rgba(255,255,255,0.02)' }, borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                <TableCell>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                    <Avatar sx={{ bgcolor: 'rgba(56, 189, 248, 0.14)', color: '#38bdf8', fontWeight: 600 }}>
                      {user.name ? user.name[0].toUpperCase() : "?"}
                    </Avatar>
                    <Typography sx={{ color: '#f8f9fa', fontWeight: 600 }}>{user.name || "Unknown User"}</Typography>
                  </Box>
                </TableCell>
                <TableCell>
                  <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.5 }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <EmailIcon sx={{ fontSize: '0.9rem', color: '#64748b' }} />
                      <Typography sx={{ color: '#cbd5e1', fontSize: '0.875rem' }}>{user.email}</Typography>
                    </Box>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <PhoneIcon sx={{ fontSize: '0.9rem', color: '#64748b' }} />
                      <Typography sx={{ color: '#cbd5e1', fontSize: '0.875rem' }}>{user.phone}</Typography>
                    </Box>
                  </Box>
                </TableCell>
                <TableCell sx={{ color: '#64748b', fontSize: '0.8rem', fontFamily: 'monospace' }}>{user._id}</TableCell>
                <TableCell align="right">
                  <Chip label="Active" size="small" sx={{ bgcolor: 'rgba(34, 197, 94, 0.1)', color: '#22c55e', fontWeight: 600 }} />
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </AdminLayout>
  );
}
