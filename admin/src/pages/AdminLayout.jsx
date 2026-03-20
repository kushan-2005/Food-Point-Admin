import React, { useEffect, useState } from "react";
import {
  Box, Typography, Drawer, List, ListItem, ListItemButton,
  ListItemIcon, ListItemText, Avatar, Divider, IconButton,
  Container, Grid, Card
} from "@mui/material";
import {
  Dashboard as DashboardIcon,
  People as PeopleIcon,
  Category as CategoryIcon,
  RestaurantMenu as MenuIcon,
  Description as AppIcon,
  RateReview as FeedbackIcon,
  Logout as LogoutIcon,
  Menu as HamburgerIcon
} from "@mui/icons-material";
import { useNavigate, useLocation, Outlet } from "react-router-dom";

const SIDEBAR_WIDTH = 260;

export default function AdminLayout({ children }) {
  const navigate = useNavigate();
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [adminName, setAdminName] = useState("Admin");

  useEffect(() => {
    const adminData = JSON.parse(localStorage.getItem("adminData"));
    if (adminData && adminData.name) {
      setAdminName(adminData.name);
    }
  }, []);

  const menuItems = [
    { text: "Dashboard", icon: <DashboardIcon />, path: "/admindashboard" },
    { text: "View Users", icon: <PeopleIcon />, path: "/admin/view-users" },
    { text: "Food Categories", icon: <CategoryIcon />, path: "/admin/manage-categories" },
    { text: "Manage Menu", icon: <MenuIcon />, path: "/admin/manage-menu" },
    { text: "Orders", icon: <AppIcon />, path: "/admin/manage-orders" },
    { text: "User Feedback", icon: <FeedbackIcon />, path: "/admin/view-feedback" },
  ];

  const handleLogout = () => {
    localStorage.removeItem("adminLoggedIn");
    localStorage.removeItem("adminToken");
    localStorage.removeItem("adminData");
    navigate("/adminlogin");
  };

  const drawer = (
    <Box sx={{ height: '100%', display: 'flex', flexDirection: 'column', bgcolor: '#1e293b', color: '#f8f9fa' }}>
      <Box sx={{ p: 3, display: 'flex', alignItems: 'center', gap: 2 }}>
        <Avatar sx={{ bgcolor: '#00c97b', fontWeight: 'bold' }}>{adminName[0]}</Avatar>
        <Box>
          <Typography variant="subtitle1" fontWeight="bold" noWrap>{adminName}</Typography>
          <Typography variant="caption" color="#94a3b8">Master Admin</Typography>
        </Box>
      </Box>

      <Divider sx={{ bgcolor: 'rgba(255,255,255,0.05)' }} />

      <List sx={{ flexGrow: 1, px: 2, py: 3 }}>
        {menuItems.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <ListItem key={item.text} disablePadding sx={{ mb: 1 }}>
              <ListItemButton
                onClick={() => navigate(item.path)}
                sx={{
                  borderRadius: '10px',
                  transition: 'all 0.3s',
                  bgcolor: isActive ? 'rgba(0, 201, 123, 0.15)' : 'transparent',
                  color: isActive ? '#00c97b' : '#94a3b8',
                  '&:hover': {
                    bgcolor: 'rgba(255,255,255,0.05)',
                    color: '#f8f9fa',
                  }
                }}
              >
                <ListItemIcon sx={{ color: 'inherit', minWidth: 40 }}>{item.icon}</ListItemIcon>
                <ListItemText primary={item.text} primaryTypographyProps={{ fontWeight: isActive ? 600 : 400 }} />
              </ListItemButton>
            </ListItem>
          );
        })}
      </List>

      <Box sx={{ p: 2 }}>
        <ListItemButton
          onClick={handleLogout}
          sx={{
            borderRadius: '10px',
            color: '#ef4444',
            '&:hover': { bgcolor: 'rgba(239, 68, 68, 0.1)' }
          }}
        >
          <ListItemIcon sx={{ color: 'inherit', minWidth: 40 }}><LogoutIcon /></ListItemIcon>
          <ListItemText primary="Logout" />
        </ListItemButton>
      </Box>
    </Box>
  );

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh', bgcolor: '#0f172a' }}>
      {/* Sidebar for desktop */}
      <Box component="nav" sx={{ width: { sm: SIDEBAR_WIDTH }, flexShrink: { sm: 0 } }}>
        <Drawer
          variant="permanent"
          sx={{
            display: { xs: 'none', sm: 'block' },
            '& .MuiDrawer-paper': { boxSizing: 'border-box', width: SIDEBAR_WIDTH, border: 'none' },
          }}
          open
        >
          {drawer}
        </Drawer>
      </Box>

      {/* Main content */}
      <Box sx={{ flexGrow: 1, width: { sm: `calc(100% - ${SIDEBAR_WIDTH}px)` } }}>
        <Box sx={{ p: { xs: 2, md: 4 } }}>
          {children || <Outlet />}
        </Box>
      </Box>
    </Box>
  );
}
