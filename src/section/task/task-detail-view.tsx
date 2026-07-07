import { useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  Box,
  Typography,
  Chip,
  Button,
  Paper,
  Stack,
  Divider,
} from "@mui/material";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";

import { useTasks } from "./context/TaskContext";
import type { IPriority } from "../../types/task";

// Helper warna chip priority — sama dengan task-view
const priorityChipSx = (priority: IPriority) => {
  if (priority === "Tinggi") return { bgcolor: "#FEF2F2", color: "#DC2626" };
  if (priority === "Sedang") return { bgcolor: "#FFFBEB", color: "#B45309" };
  return { bgcolor: "#F8FAFC", color: "#94A3B8", border: "1px solid #E2E8F0" };
};

// Helper cek overdue — sama persis dengan aslinya
const isOverdue = (dueDate?: string, done?: boolean): boolean => {
  if (!dueDate || done) return false;
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const due = new Date(dueDate);
  due.setHours(0, 0, 0, 0);
  return due < today;
};

// Komponen kecil: satu baris label + value di detail
function DetailRow({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <Box>
      <Typography
        sx={{
          fontSize: 10,
          fontWeight: 600,
          textTransform: "uppercase",
          letterSpacing: "0.07em",
          color: "#94A3B8",
          mb: 0.75,
        }}
      >
        {label}
      </Typography>
      {children}
    </Box>
  );
}

export default function TaskDetailView() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  // Logic tidak diubah
  const { tasks, deleteTask } = useTasks();

  const task = tasks.find((task) => task.id === id);

  useEffect(() => {
    if (!task) navigate("/404", { replace: true });
  }, [task, navigate]);

  if (!task) return null;

  const overdue = isOverdue(task.dueDate, task.done);

  const handleDelete = () => {
    deleteTask(task.id);
    navigate("/");
  };

  return (
    <Box sx={{ maxWidth: 640, mx: "auto" }}>
      <Paper
        variant="outlined"
        sx={{
          borderRadius: 2,
          borderColor: "#E2E8F0",
          bgcolor: "#fff",
          overflow: "hidden",
        }}
      >
        {/* ── Header paper ── */}
        <Box
          sx={{
            px: 3,
            py: 2,
            borderBottom: "1px solid #F1F5F9",
            display: "flex",
            alignItems: "center",
            gap: 1,
          }}
        >
          <Button
            size="small"
            startIcon={<ArrowBackIcon sx={{ fontSize: 12 }} />}
            onClick={() => navigate("/")}
            sx={{
              fontSize: 11,
              color: "#64748B",
              fontWeight: 500,
              px: 1,
              minWidth: 0,
              "&:hover": { bgcolor: "#F8FAFC" },
            }}
          >
            Kembali
          </Button>
          <Typography sx={{ fontSize: 11, color: "#CBD5E1" }}>·</Typography>
          <Typography sx={{ fontSize: 12, fontWeight: 600, color: "#1E293B" }}>
            Detail Task
          </Typography>
        </Box>

        {/* ── Body ── */}
        <Box sx={{ px: 3, py: 2.5 }}>
          {/* Judul task besar */}
          <Typography
            sx={{
              fontSize: 16,
              fontWeight: 700,
              color: "#1E293B",
              letterSpacing: -0.3,
              mb: 2,
              textDecoration: task.done ? "line-through" : "none",
            }}
          >
            {task.title}
          </Typography>

          <Stack spacing={2} divider={<Divider sx={{ borderColor: "#F1F5F9" }} />}>

            {/* Status */}
            <DetailRow label="Status">
              <Chip
                label={task.done ? "Selesai" : "Aktif"}
                size="small"
                sx={{
                  height: 20,
                  fontSize: 11,
                  fontWeight: 500,
                  borderRadius: 1,
                  ...(task.done
                    ? { bgcolor: "#F0FDF4", color: "#16A34A" }
                    : { bgcolor: "#EFF6FF", color: "#3B82F6" }),
                }}
              />
            </DetailRow>

            {/* Prioritas */}
            <DetailRow label="Prioritas">
              <Chip
                label={task.priority}
                size="small"
                sx={{
                  height: 20,
                  fontSize: 11,
                  fontWeight: 500,
                  borderRadius: 1,
                  ...priorityChipSx(task.priority),
                }}
              />
            </DetailRow>

            {/* Kategori */}
            <DetailRow label="Kategori">
              {task.category && task.category.length > 0 ? (
                <Stack direction="row" spacing={0.75} flexWrap="wrap">
                  {task.category.map((cat) => (
                    <Chip
                      key={cat}
                      label={cat}
                      size="small"
                      sx={{
                        height: 20,
                        fontSize: 11,
                        fontWeight: 500,
                        borderRadius: 1,
                        bgcolor: "#F1F5F9",
                        color: "#475569",
                      }}
                    />
                  ))}
                </Stack>
              ) : (
                <Typography sx={{ fontSize: 12, color: "#CBD5E1" }}>—</Typography>
              )}
            </DetailRow>

            {/* Deadline */}
            <DetailRow label="Deadline">
              {task.dueDate ? (
                <Stack direction="row" spacing={1} alignItems="center">
                  <Typography
                    sx={{
                      fontSize: 12,
                      color: overdue ? "#EF4444" : "#475569",
                      fontWeight: 500,
                    }}
                  >
                    {task.dueDate}
                  </Typography>
                  {overdue && (
                    <Chip
                      label="Overdue"
                      size="small"
                      sx={{
                        height: 18,
                        fontSize: 10,
                        fontWeight: 600,
                        borderRadius: 0.75,
                        bgcolor: "#FEF2F2",
                        color: "#DC2626",
                      }}
                    />
                  )}
                </Stack>
              ) : (
                <Typography sx={{ fontSize: 12, color: "#CBD5E1" }}>—</Typography>
              )}
            </DetailRow>

            {/* Dibuat pada */}
            <DetailRow label="Dibuat pada">
              <Typography sx={{ fontSize: 12, color: "#475569" }}>
                {new Date(task.createdAt).toLocaleString("id-ID")}
              </Typography>
            </DetailRow>
          </Stack>
        </Box>

        {/* ── Footer tombol aksi ── */}
        <Box
          sx={{
            px: 3,
            py: 2,
            borderTop: "1px solid #F1F5F9",
            display: "flex",
            gap: 1,
          }}
        >
          <Button
            variant="contained"
            disableElevation
            size="small"
            startIcon={<EditIcon sx={{ fontSize: 13 }} />}
            onClick={() => navigate(`/task/edit/${task.id}`)}
            sx={{
              fontSize: 11,
              fontWeight: 600,
              px: 2,
              bgcolor: "#2563EB",
              borderRadius: 1.5,
              "&:hover": { bgcolor: "#1D4ED8" },
            }}
          >
            Edit
          </Button>

          <Button
            variant="outlined"
            size="small"
            startIcon={<DeleteIcon sx={{ fontSize: 13 }} />}
            onClick={handleDelete}
            sx={{
              fontSize: 11,
              fontWeight: 600,
              px: 2,
              borderRadius: 1.5,
              borderColor: "#FECACA",
              color: "#EF4444",
              "&:hover": { bgcolor: "#FEF2F2", borderColor: "#EF4444" },
            }}
          >
            Hapus
          </Button>
        </Box>
      </Paper>
    </Box>
  );
}
