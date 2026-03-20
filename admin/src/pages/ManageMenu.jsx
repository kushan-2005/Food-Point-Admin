import React, { useState, useEffect } from "react";
import {
  Typography, Box, Card, CardContent, Grid, Button, Table,
  TableBody, TableCell, TableContainer, TableHead, TableRow,
  Paper, IconButton, TextField, CircularProgress, Select, MenuItem, InputLabel, FormControl
} from "@mui/material";
import { Delete as DeleteIcon, Add as AddIcon, Restaurant as FoodIcon } from "@mui/icons-material";
import AdminLayout from "./AdminLayout";

export default function ManageMenu() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [newItem, setNewItem] = useState({
    name: "", brand: "", description: "", price: "", stock: "", image: "", category: ""
  });

  const fetchData = async () => {
    try {
      const [prodRes, catRes] = await Promise.all([
        fetch("http://localhost:9000/api/products/all"),
        fetch("http://localhost:9000/api/categories/all")
      ]);
      const prodData = await prodRes.json();
      const catData = await catRes.json();
      setProducts(prodData.data || []);
      setCategories(catData.data || []);
      setLoading(false);
    } catch (error) {
      console.error(error);
      setLoading(false);
    }
  };

  useEffect(() => { fetchData(); }, []);

  const handleAddItem = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch("http://localhost:9000/api/products/add", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...newItem, createdAt: new Date() }),
      });
      if (res.ok) {
        setNewItem({ name: "", brand: "", description: "", price: "", stock: "", image: "", category: "" });
        fetchData();
      }
    } catch (error) {
      console.error(error);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Delete this menu item?")) {
      try {
        await fetch(`http://localhost:9000/api/products/delete/${id}`, { method: "DELETE" });
        fetchData();
      } catch (error) {
        console.error(error);
      }
    }
  };

  return (
    <AdminLayout>
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" fontWeight="bold" sx={{ color: '#f8f9fa' }}>Manage Menu</Typography>
        <Typography variant="body1" sx={{ color: '#94a3b8' }}>Add and manage your food items</Typography>
      </Box>

      <Grid container spacing={4}>
        <Grid item xs={12} lg={4}>
          <Card sx={{ bgcolor: '#1e293b', p: 1, borderRadius: '16px', border: '1px solid rgba(255,255,255,0.05)' }}>
            <CardContent>
              <Typography variant="h6" sx={{ color: '#f8f9fa', mb: 3 }}>Add Menu Item</Typography>
              <form onSubmit={handleAddItem}>
                <TextField fullWidth label="Food Name" value={newItem.name} onChange={(e) => setNewItem({ ...newItem, name: e.target.value })} sx={formStyles} required />
                <Grid container spacing={2}>
                  <Grid item xs={6}>
                    <TextField fullWidth label="Price (₹)" type="number" value={newItem.price} onChange={(e) => setNewItem({ ...newItem, price: e.target.value })} sx={formStyles} required />
                  </Grid>
                  <Grid item xs={6}>
                    <TextField fullWidth label="Stock" type="number" value={newItem.stock} onChange={(e) => setNewItem({ ...newItem, stock: e.target.value })} sx={formStyles} required />
                  </Grid>
                </Grid>
                <TextField fullWidth label="Brand/Restaurant" value={newItem.brand} onChange={(e) => setNewItem({ ...newItem, brand: e.target.value })} sx={formStyles} required />
                <FormControl fullWidth sx={formStyles} required>
                  <InputLabel>Category</InputLabel>
                  <Select
                    value={newItem.category}
                    label="Category"
                    onChange={(e) => setNewItem({ ...newItem, category: e.target.value })}
                    MenuProps={{ PaperProps: { sx: { bgcolor: '#1e293b', color: '#f8f9fa' } } }}
                  >
                    {categories.map((cat) => (
                      <MenuItem key={cat._id} value={cat.name}>{cat.name}</MenuItem>
                    ))}
                  </Select>
                </FormControl>
                <TextField fullWidth label="Description" multiline rows={2} value={newItem.description} onChange={(e) => setNewItem({ ...newItem, description: e.target.value })} sx={formStyles} required />
                <TextField fullWidth label="Image URL" value={newItem.image} onChange={(e) => setNewItem({ ...newItem, image: e.target.value })} sx={formStyles} required />

                <Button fullWidth variant="contained" type="submit" startIcon={<AddIcon />} sx={{ bgcolor: '#00c97b', py: 1.5, mt: 1, fontWeight: 600, '&:hover': { bgcolor: '#009f63' } }}>
                  Add to Menu
                </Button>
              </form>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} lg={8}>
          <TableContainer component={Paper} sx={{ bgcolor: '#1e293b', borderRadius: '16px', border: '1px solid rgba(255,255,255,0.05)', backgroundImage: 'none' }}>
            <Table>
              <TableHead>
                <TableRow sx={{ borderBottom: '1.5px solid rgba(255,255,255,0.05)' }}>
                  <TableCell sx={{ color: '#94a3b8', fontWeight: 600 }}>ITEM</TableCell>
                  <TableCell sx={{ color: '#94a3b8', fontWeight: 600 }}>CATEGORY</TableCell>
                  <TableCell sx={{ color: '#94a3b8', fontWeight: 600 }}>BRAND</TableCell>
                  <TableCell sx={{ color: '#94a3b8', fontWeight: 600 }}>PRICE</TableCell>
                  <TableCell sx={{ color: '#94a3b8', fontWeight: 600 }}>STOCK</TableCell>
                  <TableCell align="right" sx={{ color: '#94a3b8', fontWeight: 600 }}>ACTION</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {loading ? (
                  <TableRow><TableCell colSpan={6} align="center" sx={{ py: 5 }}><CircularProgress /></TableCell></TableRow>
                ) : products.map((item) => (
                  <TableRow key={item._id} sx={{ '&:hover': { bgcolor: 'rgba(255,255,255,0.02)' }, borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                    <TableCell>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                        <Box component="img" src={item.image} sx={{ width: 45, height: 45, borderRadius: '8px', objectFit: 'cover' }} />
                        <Typography sx={{ color: '#f8f9fa', fontWeight: 500 }}>{item.name}</Typography>
                      </Box>
                    </TableCell>
                    <TableCell sx={{ color: '#a855f7' }}>{item.category}</TableCell>
                    <TableCell sx={{ color: '#94a3b8' }}>{item.brand}</TableCell>
                    <TableCell sx={{ color: '#00c97b', fontWeight: 600 }}>₹{item.price}</TableCell>
                    <TableCell sx={{ color: '#f8f9fa' }}>{item.stock}</TableCell>
                    <TableCell align="right">
                      <IconButton onClick={() => handleDelete(item._id)} sx={{ color: '#ef4444' }}><DeleteIcon /></IconButton>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </Grid>
      </Grid>
    </AdminLayout>
  );
}

const formStyles = {
  mb: 2,
  '& .MuiOutlinedInput-root': {
    color: '#f8f9fa',
    '& fieldset': { borderColor: 'rgba(255,255,255,0.1)' },
    '&:hover fieldset': { borderColor: 'rgba(255,255,255,0.2)' }
  },
  '& .MuiInputLabel-root': { color: '#94a3b8' }
};