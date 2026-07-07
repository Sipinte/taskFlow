import { Box, Button, Typography } from "@mui/material";
import { Link } from "react-router-dom";

export default function NotFoundView() {
  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        minHeight: "60vh",
        textAlign: "center",
        gap: 1.5,
      }}
    >
      {/* Angka 404 besar */}
      <Typography
        sx={{
          fontSize: 64,
          fontWeight: 800,
          color: "#1E293B",
          letterSpacing: -2,
          lineHeight: 1,
        }}
      >
        404
      </Typography>

      <Typography sx={{ fontSize: 14, fontWeight: 600, color: "#1E293B" }}>
        Halaman tidak ditemukan
      </Typography>

      <Typography sx={{ fontSize: 12, color: "#94A3B8", maxWidth: 280 }}>
        Halaman yang kamu cari tidak ada atau sudah dihapus.
      </Typography>

      <Button
        component={Link}
        to="/"
        variant="contained"
        disableElevation
        size="small"
        sx={{
          mt: 1,
          fontSize: 11,
          fontWeight: 600,
          px: 2.5,
          py: 0.75,
          borderRadius: 1.5,
          bgcolor: "#2563EB",
          "&:hover": { bgcolor: "#1D4ED8" },
        }}
      >
        Kembali ke Dashboard
      </Button>
    </Box>
  );
}
