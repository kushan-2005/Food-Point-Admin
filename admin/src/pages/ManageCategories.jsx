import React, { useState, useEffect } from "react";
import { 
  Typography, Box, Card, CardContent, Grid, Button, Table, 
  TableBody, TableCell, TableContainer, TableHead, TableRow, 
  Paper, IconButton, TextField, CircularProgress
} from "@mui/material";
import { Delete as DeleteIcon, Add as AddIcon, Image as ImageIcon } from "@mui/icons-material";
import AdminLayout from "./AdminLayout";

export default function ManageCategories() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [newCategory, setNewCategory] = useState({ name: "", image: "" });

  const fetchCategories = async () => {
    try {
      const res = await fetch("http://localhost:9000/api/categories/all");
      const data = await res.json();
      setCategories(data.data || []);
      setLoading(false);
    } catch (error) {
      console.error(error);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  const handleAddCategory = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch("http://localhost:9000/api/categories/add", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newCategory),
      });
      if (res.ok) {
        setNewCategory({ name: "", image: "" });
        fetchCategories();
      }
    } catch (error) {
      console.error(error);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Delete this category?")) {
      try {
        await fetch(`http://localhost:9000/api/categories/delete/${id}`, { method: "DELETE" });
        fetchCategories();
      } catch (error) {
        console.error(error);
      }
    }
  };

  return (
    <AdminLayout>
      <Box sx={{ mb: 4, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Box>
          <Typography variant="h4" fontWeight="bold" sx={{ color: '#f8f9fa' }}>Food Categories</Typography>
          <Typography variant="body1" sx={{ color: '#94a3b8' }}>Organize your menu by categories</Typography>
        </Box>
      </Box>

      <Grid container spacing={4}>
        <Grid item xs={12} md={4}>
          <Card sx={{ bgcolor: '#1e293b', p: 1, borderRadius: '16px', border: '1px solid rgba(255,255,255,0.05)' }}>
            <CardContent>
              <Typography variant="h6" sx={{ color: '#f8f9fa', mb: 3 }}>Add New Category</Typography>
              <form onSubmit={handleAddCategory}>
                <TextField 
                  fullWidth
                  label="Category Name"
                  variant="outlined"
                  value={newCategory.name}
                  onChange={(e) => setNewCategory({...newCategory, name: e.target.value})}
                  sx={{ mb: 2, '& .MuiOutlinedInput-root': { color: '#f8f9fa', '& fieldset': { borderColor: 'rgba(255,255,255,0.1)' } } }}
                  InputLabelProps={{ style: { color: '#94a3b8' } }}
                  placeholder="e.g., Italian, Burgers, Desserts"
                  required
                />
                <TextField 
                  fullWidth
                  label="Image URL"
                  variant="outlined"
                  value={newCategory.image}
                  onChange={(e) => setNewCategory({...newCategory, image: e.target.value})}
                  sx={{ mb: 3, '& .MuiOutlinedInput-root': { color: '#f8f9fa', '& fieldset': { borderColor: 'rgba(255,255,255,0.1)' } } }}
                  InputLabelProps={{ style: { color: '#94a3b8' } }}
                  placeholder="Paste image link here"
                />
                <Button 
                  fullWidth 
                  variant="contained" 
                  type="submit"
                  startIcon={<AddIcon />}
                  sx={{ 
                    bgcolor: '#00c97b', 
                    py: 1.5, 
                    fontWeight: 600,
                    '&:hover': { bgcolor: '#009f63' } 
                  }}
                >
                  Create Category
                </Button>
              </form>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={8}>
          <TableContainer component={Paper} sx={{ bgcolor: '#1e293b', borderRadius: '16px', border: '1px solid rgba(255,255,255,0.05)', backgroundImage: 'none' }}>
            <Table>
              <TableHead>
                <TableRow sx={{ borderBottom: '1.5px solid rgba(255,255,255,0.05)' }}>
                  <TableCell sx={{ color: '#94a3b8', fontWeight: 600 }}>IMAGE</TableCell>
                  <TableCell sx={{ color: '#94a3b8', fontWeight: 600 }}>NAME</TableCell>
                  <TableCell sx={{ color: '#94a3b8', fontWeight: 600 }}>ID</TableCell>
                  <TableCell align="right" sx={{ color: '#94a3b8', fontWeight: 600 }}>ACTION</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {loading ? (
                  <TableRow><TableCell colSpan={4} align="center" sx={{ py: 5 }}><CircularProgress /></TableCell></TableRow>
                ) : categories.map((cat) => (
                  <TableRow key={cat._id} sx={{ '&:hover': { bgcolor: 'rgba(255,255,255,0.02)' }, borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                    <TableCell>
                      {cat.image ? (
                        <Box component="img" src={cat.image} sx={{ width: 50, height: 50, borderRadius: '8px', objectFit: 'cover' }} />
                      ) : (
                        <Box sx={{ width: 50, height: 50, borderRadius: '8px', bgcolor: 'rgba(255,255,255,0.05)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                          <ImageIcon sx={{ color: '#475569' }} />
                        </Box>
                      )}
                    </TableCell>
                    <TableCell sx={{ color: '#f8f9fa', fontWeight: 500 }}>{cat.name}</TableCell>
                    <TableCell sx={{ color: '#64748b', fontSize: '0.75rem' }}>{cat._id}</TableCell>
                    <TableCell align="right">
                      <IconButton onClick={() => handleDelete(cat._id)} sx={{ color: '#ef4444', '&:hover': { bgcolor: 'rgba(239, 68, 68, 0.1)' } }}>
                        <DeleteIcon />
                      </IconButton>
                    </TableCell>
                  </TableRow>
                ))}
                {!loading && categories.length === 0 && (
                  <TableRow><TableCell colSpan={4} align="center" sx={{ py: 5, color: '#94a3b8' }}>No categories found</TableCell></TableRow>
                )}
              </TableBody>
            </Table>
          </TableContainer>
        </Grid>
      </Grid>
    </AdminLayout>
  );
}