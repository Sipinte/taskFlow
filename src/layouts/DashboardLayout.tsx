import { Outlet, useLocation } from "react-router-dom";
import {
  Box,
  AppBar,
  Toolbar,
  Typography,
  Drawer,
  List,
  ListItemButton,
  ListItemText,
  ListSubheader,
} from "@mui/material";
import { Link } from "react-router-dom";

const drawerWidth = 200;

export default function DashboardLayout() {
  // useLocation dipakai supaya nav item yang aktif bisa dikasih style berbeda
  const { pathname } = useLocation();

  return (
    <Box sx={{ display: "flex", minHeight: "100vh", bgcolor: "#F8FAFC" }}>

      {/* ── AppBar (topbar biru di atas) ── */}
      <AppBar
        position="fixed"
        sx={{
          bgcolor: "#2563EB",                  // biru yang lebih kalem dari default MUI
          borderBottom: "1px solid #1D4ED8",   // garis tipis biar tidak float
          zIndex: (theme) => theme.zIndex.drawer + 1, // tetap di atas drawer
        }}
      >
        <Toolbar sx={{ minHeight: "48px !important", px: 2.5 }}>
          {/* Logo / nama app */}
          <Typography
            variant="subtitle1"
            fontWeight={700}
            letterSpacing={-0.3}
            sx={{ color: "#fff", fontSize: 14 }}
          >
            Task
            <Box component="span" sx={{ color: "#93C5FD" }}>
              Flow
            </Box>
          </Typography>
        </Toolbar>
      </AppBar>

      {/* ── Sidebar (drawer kiri) ── */}
      <Drawer
        variant="permanent"
        sx={{
          width: drawerWidth,
          flexShrink: 0,
          "& .MuiDrawer-paper": {
            width: drawerWidth,
            mt: "48px",                        // turun sejauh tinggi AppBar
            bgcolor: "#fff",
            borderRight: "1px solid #E2E8F0",  // border tipis, bukan shadow
            boxShadow: "none",
          },
        }}
      >
        <List
          dense                                // jarak antar item lebih kecil
          subheader={
            <ListSubheader
              sx={{
                fontSize: 10,
                fontWeight: 600,
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                color: "#94A3B8",
                lineHeight: "32px",
                px: 2,
                mt: 1,
                bgcolor: "transparent",
              }}
            >
              Menu
            </ListSubheader>
          }
        >
          {/* Nav item: Dashboard */}
          <ListItemButton
            component={Link}
            to="/"
            selected={pathname === "/"}        
            sx={{
              mx: 1,
              borderRadius: 1.5,
              mb: 0.5,
              "&.Mui-selected": {
                bgcolor: "#EFF6FF",
                color: "#2563EB",
              },
              "&.Mui-selected:hover": {
                bgcolor: "#DBEAFE",
              },
              "&:hover": {
                bgcolor: "#F8FAFC",
              },
            }}
          >
            <ListItemText
              primary="Dashboard"
              primaryTypographyProps={{
                fontSize: 12,
                fontWeight: pathname === "/" ? 600 : 500,
                color: pathname === "/" ? "#2563EB" : "#64748B",
              }}
            />
          </ListItemButton>

          {/* Nav item: Tambah Task */}
          <ListItemButton
            component={Link}
            to="/task/add"
            selected={pathname === "/task/add"}
            sx={{
              mx: 1,
              borderRadius: 1.5,
              mb: 0.5,
              "&.Mui-selected": {
                bgcolor: "#EFF6FF",
                color: "#2563EB",
              },
              "&.Mui-selected:hover": {
                bgcolor: "#DBEAFE",
              },
              "&:hover": {
                bgcolor: "#F8FAFC",
              },
            }}
          >
            <ListItemText
              primary="Tambah Task"
              primaryTypographyProps={{
                fontSize: 12,
                fontWeight: pathname === "/task/add" ? 600 : 500,
                color: pathname === "/task/add" ? "#2563EB" : "#64748B",
              }}
            />
          </ListItemButton>
        </List>
      </Drawer>

      {/* ── Konten utama ── */}
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          pt: "48px",                          
          px: 3,
          py: 3,
          mt: "48px",
          minHeight: "100vh",
          bgcolor: "#F8FAFC",
        }}
      >
        <Outlet />
      </Box>
    </Box>
  );
}
