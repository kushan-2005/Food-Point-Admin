import React, { useState, useEffect } from "react";
import { 
  Typography, Grid, Card, CardContent, Box, CircularProgress, 
  Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper
} from "@mui/material";
import { 
  People as UsersIcon, 
  Restaurant as MenuIcon, 
  Star as StarIcon, 
  Category as CategoryIcon,
  Description as OrdersIcon
} from "@mui/icons-material";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell, CartesianGrid } from 'recharts';
import AdminLayout from "./AdminLayout";

export default function AdminDashboard() {
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    users: 0,
    products: 0,
    categories: 0,
    orders: 0,
    feedback: 0
  });

  useEffect(() => {
    const fetchData = async () => {
      try {
        const endpoints = [
          "http://localhost:9000/users/getUser",
          "http://localhost:9000/api/products/all",
          "http://localhost:9000/api/categories/all",
          "http://localhost:9000/api/orders/all",
          "http://localhost:9000/api/feedback/all"
        ];

        const [usersRes, productsRes, categoriesRes, ordersRes, feedbackRes] = await Promise.all(
          endpoints.map(url => fetch(url).catch(err => ({ ok: false, json: () => ({ data: [] }) })))
        );

        const [users, products, categories, orders, feedback] = await Promise.all(
          [usersRes, productsRes, categoriesRes, ordersRes, feedbackRes].map(res => 
            res.ok ? res.json().catch(() => ({ data: [] })) : { data: [] }
          )
        );

        const getCount = (obj) => {
          if (!obj) return 0;
          if (Array.isArray(obj)) return obj.length;
          // Check for common keys across different backend versions
          const array = obj.data || obj.users || obj.feedbacks || obj.products || obj.categories || obj.items || obj.orders;
          return Array.isArray(array) ? array.length : 0;
        };

        setStats({
          users: getCount(users),
          products: getCount(products),
          categories: getCount(categories),
          orders: getCount(orders),
          feedback: getCount(feedback)
        });
        setLoading(false);
      } catch (error) {
        console.error("Dashboard error:", error);
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const statCards = [
    { title: "Total Users", value: stats.users, icon: <UsersIcon sx={{ fontSize: 40, color: '#38bdf8' }} />, bg: 'rgba(56, 189, 248, 0.1)' },
    { title: "Menu Items", value: stats.products, icon: <MenuIcon sx={{ fontSize: 40, color: '#00c97b' }} />, bg: 'rgba(0, 201, 123, 0.1)' },
    { title: "Orders", value: stats.orders, icon: <OrdersIcon sx={{ fontSize: 40, color: '#fbbf24' }} />, bg: 'rgba(251, 191, 36, 0.1)' },
    { title: "Feedback", value: stats.feedback, icon: <StarIcon sx={{ fontSize: 40, color: '#f59e0b' }} />, bg: 'rgba(245, 158, 11, 0.1)' },
  ];

  const chartData = [
    { name: 'Users', value: stats.users, color: '#38bdf8' },
    { name: 'Menu', value: stats.products, color: '#00c97b' },
    { name: 'Categories', value: stats.categories, color: '#a855f7' },
    { name: 'Orders', value: stats.orders, color: '#fbbf24' },
    { name: 'Feedback', value: stats.feedback, color: '#f59e0b' },
  ];

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <Box sx={{ bgcolor: '#0f172a', p: 1.5, border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px' }}>
          <Typography sx={{ color: '#f8f9fa', fontWeight: 'bold' }}>{label}</Typography>
          <Typography sx={{ color: payload[0].payload.color }}>
            Total: {payload[0].value}
          </Typography>
        </Box>
      );
    }
    return null;
  };

  return (
    <AdminLayout>
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" fontWeight="bold" sx={{ color: '#f8f9fa' }}>Dashboard Overview</Typography>
        <Typography variant="body1" sx={{ color: '#94a3b8' }}>Welcome back! Here's what's happening today.</Typography>
      </Box>

      {loading ? (
        <Box sx={{ display: 'flex', justifyContent: 'center', p: 8 }}><CircularProgress color="success" /></Box>
      ) : (
        <>
          <Grid container spacing={3} sx={{ mb: 5 }}>
            {statCards.map((stat, index) => (
              <Grid item xs={12} sm={6} md={3} key={index}>
                <Card sx={{ bgcolor: '#1e293b', border: '1px solid rgba(255,255,255,0.05)', borderRadius: '16px' }}>
                  <CardContent sx={{ display: 'flex', alignItems: 'center', p: 3 }}>
                    <Box sx={{ p: 1.5, borderRadius: '12px', bgcolor: stat.bg, mr: 2 }}>{stat.icon}</Box>
                    <Box>
                      <Typography variant="body2" sx={{ color: '#94a3b8', fontWeight: 500 }}>{stat.title}</Typography>
                      <Typography variant="h4" sx={{ color: '#f8f9fa', fontWeight: 700 }}>{stat.value}</Typography>
                    </Box>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>

          <Typography variant="h5" fontWeight="bold" sx={{ color: '#f8f9fa', mb: 2 }}>Platform Activity</Typography>
          <Card sx={{ bgcolor: '#1e293b', borderRadius: '16px', border: '1px solid rgba(255,255,255,0.05)', overflow: 'hidden' }}>
            <Box sx={{ p: 4, height: 350 }}>
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData} margin={{ top: 20, right: 30, left: 0, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                  <XAxis 
                    dataKey="name" 
                    stroke="#94a3b8" 
                    tick={{ fill: '#94a3b8', fontSize: 13 }}
                    axisLine={{ stroke: 'rgba(255,255,255,0.1)' }}
                    tickLine={false}
                  />
                  <YAxis 
                    stroke="#94a3b8" 
                    tick={{ fill: '#94a3b8', fontSize: 13 }}
                    axisLine={false}
                    tickLine={false}
                    allowDecimals={false}
                  />
                  <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(255,255,255,0.03)' }} />
                  <Bar dataKey="value" radius={[6, 6, 0, 0]} maxBarSize={60}>
                    {chartData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </Box>
          </Card>
        </>
      )}
    </AdminLayout>
  );
}