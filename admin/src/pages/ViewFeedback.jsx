import React, { useState, useEffect } from "react";
import { 
  Typography, Box, Card, CardContent, Grid, Button, Table, TableBody, TableCell, 
  TableContainer, TableHead, TableRow, Paper, Rating, IconButton, CircularProgress
} from "@mui/material";
import { Delete as DeleteIcon, ChatBubbleOutline as FeedbackIcon } from "@mui/icons-material";
import AdminLayout from "./AdminLayout";

export default function ViewFeedback() {
  const [feedback, setFeedback] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchFeedback = async () => {
    try {
      const res = await fetch("http://localhost:9000/api/feedback/all");
      const data = await res.json();
      // Handle both backend versions
      setFeedback(data.data || data.feedbacks || (Array.isArray(data) ? data : []));
      setLoading(false);
    } catch (error) {
      console.error(error);
      setLoading(false);
    }
  };

  useEffect(() => { fetchFeedback(); }, []);

  const handleDelete = async (id) => {
    if (window.confirm("Delete this feedback?")) {
      try {
        const res = await fetch(`http://localhost:9000/api/feedback/delete/${id}`, { method: "DELETE" });
        if (res.ok) {
          fetchFeedback();
        } else {
          console.error("Failed to delete from backend.");
        }
      } catch (error) {
        console.error(error);
      }
    }
  };

  return (
    <AdminLayout>
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" fontWeight="bold" sx={{ color: '#f8f9fa' }}>User Feedback</Typography>
        <Typography variant="body1" sx={{ color: '#94a3b8' }}>What customers are saying about FOOD-POINT</Typography>
      </Box>

      <Grid container spacing={3}>
        {loading ? (
             <Grid item xs={12} sx={{ textAlign: 'center', py: 5 }}><CircularProgress /></Grid>
        ) : feedback.map((fb) => (
          <Grid item xs={12} md={6} key={fb._id}>
            <Card sx={{ bgcolor: '#1e293b', p: 1, borderRadius: '16px', border: '1px solid rgba(255,255,255,0.05)', position: 'relative' }}>
              <IconButton 
                onClick={() => handleDelete(fb._id)}
                sx={{ position: 'absolute', top: 12, right: 12, color: 'rgba(255,255,255,0.2)', '&:hover': { color: '#ef4444' } }}
              >
                <DeleteIcon fontSize="small" />
              </IconButton>
              <CardContent>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 2, gap: 2 }}>
                  <Box sx={{ bgcolor: 'rgba(56, 189, 248, 0.1)', p: 1, borderRadius: '10px' }}>
                    <FeedbackIcon sx={{ color: '#38bdf8' }} />
                  </Box>
                  <Box>
                    <Typography sx={{ color: '#f8f9fa', fontWeight: 600 }}>{fb.userId?.name || fb.userName || "Guest User"}</Typography>
                    <Typography sx={{ color: '#64748b', fontSize: '0.75rem' }}>
                      {fb.date || fb.createdAt ? new Date(fb.date || fb.createdAt).toLocaleDateString() : 'Recent'}
                    </Typography>
                  </Box>
                </Box>
                
                <Rating value={fb.rating || 5} readOnly size="small" sx={{ mb: 1.5 }} />
                
                <Typography variant="body1" sx={{ color: '#cbd5e1', fontStyle: 'italic', lineHeight: 1.7 }}>
                  "{fb.message}"
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
        {!loading && feedback.length === 0 && (
          <Grid item xs={12} sx={{ textAlign: 'center', py: 5, color: '#94a3b8' }}>No feedback entries yet.</Grid>
        )}
      </Grid>
    </AdminLayout>
  );
}
