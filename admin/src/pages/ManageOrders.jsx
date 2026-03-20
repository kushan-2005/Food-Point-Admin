import React, { useState, useEffect } from "react";
import { 
  Typography, Box, Card, Grid, Button, Table, TableBody, TableCell, 
  TableContainer, TableHead, TableRow, Paper, Chip, Stack, CircularProgress,
  Select, MenuItem, FormControl, InputLabel, IconButton
} from "@mui/material";
import { Check as AcceptIcon, Close as RejectIcon, Description as AppIcon, LocalShipping as ShippingIcon, Delete as DeleteIcon } from "@mui/icons-material";
import AdminLayout from "./AdminLayout";

export default function ManageOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchOrders = async () => {
    try {
      const res = await fetch("http://localhost:9000/api/orders/all");
      const data = await res.json();
      setOrders(data.orders || []);
      setLoading(false);
    } catch (error) {
      console.error(error);
      setLoading(false);
    }
  };

  useEffect(() => { fetchOrders(); }, []);

  const handleStatusUpdate = async (id, status, paymentStatus) => {
    try {
      const res = await fetch(`http://localhost:9000/api/orders/update-status/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status, paymentStatus }),
      });
      if (res.ok) fetchOrders();
    } catch (error) {
      console.error(error);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Delete this order?")) {
      try {
        const res = await fetch(`http://localhost:9000/api/orders/delete/${id}`, { method: "DELETE" });
        if (res.ok) {
          fetchOrders();
        } else {
          console.error("Failed to delete order from backend.");
        }
      } catch (error) {
        console.error(error);
      }
    }
  };

  const statusOptions = ['Order Confirmed', 'Preparing Food', 'Out for Delivery', 'Delivered'];
  const paymentOptions = ['Pending', 'Paid'];

  return (
    <AdminLayout>
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" fontWeight="bold" sx={{ color: '#f8f9fa' }}>Manage Orders</Typography>
        <Typography variant="body1" sx={{ color: '#94a3b8' }}>Review and update user orders</Typography>
      </Box>

      <TableContainer component={Paper} sx={{ bgcolor: '#1e293b', borderRadius: '16px', border: '1px solid rgba(255,255,255,0.05)', backgroundImage: 'none', overflowX: 'auto' }}>
        <Table>
          <TableHead>
            <TableRow sx={{ borderBottom: '1.5px solid rgba(255,255,255,0.05)' }}>
              <TableCell sx={{ color: '#94a3b8', fontWeight: 600 }}>ORDER ID</TableCell>
              <TableCell sx={{ color: '#94a3b8', fontWeight: 600 }}>USER DETAILS</TableCell>
              <TableCell sx={{ color: '#94a3b8', fontWeight: 600 }}>ITEMS</TableCell>
              <TableCell sx={{ color: '#94a3b8', fontWeight: 600 }}>TOTAL</TableCell>
              <TableCell sx={{ color: '#94a3b8', fontWeight: 600 }}>ORDER STATUS</TableCell>
              <TableCell sx={{ color: '#94a3b8', fontWeight: 600 }}>PAYMENT</TableCell>
              <TableCell align="right" sx={{ color: '#94a3b8', fontWeight: 600 }}>ACTION</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {loading ? (
              <TableRow><TableCell colSpan={7} align="center" sx={{ py: 5 }}><CircularProgress sx={{ color: '#00c97b' }} /></TableCell></TableRow>
            ) : orders.map((order) => (
              <TableRow key={order._id} sx={{ '&:hover': { bgcolor: 'rgba(255,255,255,0.02)' }, borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                <TableCell sx={{ color: '#38bdf8', fontWeight: 500 }}>#{order.orderId}</TableCell>
                <TableCell>
                  <Box>
                    <Typography sx={{ color: '#f8f9fa', fontWeight: 500 }}>{order.userName}</Typography>
                    <Typography sx={{ color: '#94a3b8', fontSize: '0.85rem', mt: 0.5, maxWidth: '200px' }}>{order.address}</Typography>
                  </Box>
                </TableCell>
                <TableCell>
                  <Stack spacing={1} sx={{ minWidth: '150px' }}>
                    {order.items?.map((item, idx) => (
                      <Chip 
                        key={idx} 
                        label={`${item.qty}x ${item.name}`} 
                        size="small" 
                        sx={{ bgcolor: 'rgba(255,255,255,0.05)', color: '#e2e8f0', justifyContent: 'flex-start', borderRadius: '8px' }} 
                      />
                    ))}
                  </Stack>
                </TableCell>
                <TableCell sx={{ color: '#00c97b', fontWeight: 'bold' }}>₹{order.total}</TableCell>
                <TableCell>
                  <FormControl size="small" sx={{ minWidth: 150 }}>
                    <Select
                      value={order.status}
                      onChange={(e) => handleStatusUpdate(order._id, e.target.value, order.paymentStatus)}
                      sx={{ 
                        color: '#f8f9fa', 
                        bgcolor: 'rgba(255,255,255,0.05)',
                        border: '1px solid rgba(255,255,255,0.1)',
                        '.MuiOutlinedInput-notchedOutline': { border: 'none' },
                        '&:hover .MuiOutlinedInput-notchedOutline': { border: 'none' },
                        '.MuiSvgIcon-root ': { fill: '#94a3b8' }
                      }}
                      MenuProps={{
                        PaperProps: {
                          sx: { bgcolor: '#1e293b', color: '#f8f9fa', border: '1px solid rgba(255,255,255,0.1)' }
                        }
                      }}
                    >
                      {statusOptions.map((opt) => (
                        <MenuItem key={opt} value={opt}>{opt}</MenuItem>
                      ))}
                    </Select>
                  </FormControl>
                </TableCell>
                <TableCell>
                  <FormControl size="small" sx={{ minWidth: 120 }}>
                    <Select
                      value={order.paymentStatus}
                      onChange={(e) => handleStatusUpdate(order._id, order.status, e.target.value)}
                      sx={{ 
                        color: order.paymentStatus === 'Paid' ? '#22c55e' : '#eab308', 
                        fontWeight: 'bold',
                        bgcolor: order.paymentStatus === 'Paid' ? 'rgba(34, 197, 94, 0.1)' : 'rgba(234, 179, 8, 0.1)',
                        border: 'none',
                        '.MuiOutlinedInput-notchedOutline': { border: 'none' },
                        '&:hover .MuiOutlinedInput-notchedOutline': { border: 'none' },
                        '.MuiSvgIcon-root ': { fill: order.paymentStatus === 'Paid' ? '#22c55e' : '#eab308' }
                      }}
                      MenuProps={{
                        PaperProps: {
                          sx: { bgcolor: '#1e293b', color: '#f8f9fa', border: '1px solid rgba(255,255,255,0.1)' }
                        }
                      }}
                    >
                      {paymentOptions.map((opt) => (
                        <MenuItem key={opt} value={opt}>{opt}</MenuItem>
                      ))}
                    </Select>
                  </FormControl>
                </TableCell>
                <TableCell align="right">
                  <IconButton onClick={() => handleDelete(order._id)} sx={{ color: '#ef4444', '&:hover': { bgcolor: 'rgba(239, 68, 68, 0.1)' } }}>
                    <DeleteIcon />
                  </IconButton>
                </TableCell>
              </TableRow>
            ))}
            {!loading && orders.length === 0 && (
              <TableRow><TableCell colSpan={7} align="center" sx={{ py: 5, color: '#94a3b8' }}>No orders found</TableCell></TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>
    </AdminLayout>
  );
}
