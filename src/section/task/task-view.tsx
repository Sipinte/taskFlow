import { useState } from "react";
import {
  Box,
  Typography,
  Button,
  Checkbox,
  IconButton,
  Chip,
  Alert,
  Stack,
  Paper,
} from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";
import { useNavigate } from "react-router-dom";

import { useTasks } from "./context/TaskContext";
import type { IPriority } from "../../types/task";

// ─── Tipe filter (tidak diubah dari aslinya) ───────────────────────────────
type FilterType = "SEMUA" | "AKTIF" | "SELESAI";

// ─── Helper: warna dot priority ────────────────────────────────────────────
// Fungsi ini hanya mengembalikan warna hex — tidak ubah logic apapun
const priorityDotColor = (priority: IPriority): string => {
  if (priority === "Tinggi") return "#EF4444";
  if (priority === "Sedang") return "#F59E0B";
  return "#CBD5E1";
};

// ─── Helper: warna chip priority ───────────────────────────────────────────
const priorityChipSx = (priority: IPriority) => {
  if (priority === "Tinggi")
    return { bgcolor: "#FEF2F2", color: "#DC2626" };
  if (priority === "Sedang")
    return { bgcolor: "#FFFBEB", color: "#B45309" };
  return { bgcolor: "#F8FAFC", color: "#94A3B8", border: "1px solid #E2E8F0" };
};

// ─── Helper: cek overdue (sama persis dengan aslinya) ─────────────────────
const isOverdue = (dueDate?: string, done?: boolean): boolean => {
  if (!dueDate || done) return false;
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const due = new Date(dueDate);
  due.setHours(0, 0, 0, 0);
  return due < today;
};

// ─── Komponen filter button ────────────────────────────────────────────────
// Dibuat terpisah supaya mudah dibaca, tapi isinya hanya styling
function FilterBtn({
  label,
  active,
  onClick,
}: {
  label: string;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <Button
      onClick={onClick}
      disableElevation
      size="small"
      sx={{
        fontSize: 11,
        fontWeight: 500,
        px: 1.5,
        py: 0.5,
        borderRadius: 1,
        minWidth: 0,
        border: "1px solid",
        borderColor: active ? "#2563EB" : "#E2E8F0",
        bgcolor: active ? "#2563EB" : "#fff",
        color: active ? "#fff" : "#64748B",
        "&:hover": {
          bgcolor: active ? "#1D4ED8" : "#F8FAFC",
          borderColor: active ? "#1D4ED8" : "#CBD5E1",
        },
      }}
    >
      {label}
    </Button>
  );
}

// ─── Komponen utama ────────────────────────────────────────────────────────
export default function TaskView() {
  const navigate = useNavigate();
  // Logic diambil persis dari aslinya — tidak diubah
  const { tasks, toggleTask, deleteTask } = useTasks();
  const [filter, setFilter] = useState<FilterType>("SEMUA");

  const total = tasks.length;
  const active = tasks.filter((task) => !task.done).length;
  const done = tasks.filter((task) => task.done).length;

  const filteredTasks = tasks.filter((task) => {
    if (filter === "AKTIF") return !task.done;
    if (filter === "SELESAI") return task.done;
    return true;
  });

  // Pisah task aktif dan selesai untuk tampilan section terpisah
  const activeTasks = filteredTasks.filter((t) => !t.done);
  const doneTasks = filteredTasks.filter((t) => t.done);

  return (
    <Box>

      {/* ── Header: judul + tombol tambah ── */}
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          mb: 2,
        }}
      >
        <Box>
          <Typography
            sx={{ fontSize: 15, fontWeight: 700, color: "#1E293B", letterSpacing: -0.2 }}
          >
            Dashboard Task
          </Typography>
          <Typography sx={{ fontSize: 11, color: "#94A3B8", mt: 0.25 }}>
            Kelola tugas dan progresmu
          </Typography>
        </Box>

        <Button
          variant="contained"
          disableElevation
          size="small"
          onClick={() => navigate("/task/add")}
          sx={{
            bgcolor: "#2563EB",
            fontSize: 11,
            fontWeight: 600,
            px: 2,
            py: 0.75,
            borderRadius: 1.5,
            "&:hover": { bgcolor: "#1D4ED8" },
          }}
        >
          + Tambah Task
        </Button>
      </Box>

      {/* ── Stat cards ── */}
      <Stack direction="row" spacing={1.5} sx={{ mb: 2 }}>
        {/* Total */}
        <Paper
          variant="outlined"
          sx={{ flex: 1, p: 1.5, borderRadius: 2, borderColor: "#E2E8F0" }}
        >
          <Typography sx={{ fontSize: 10, fontWeight: 600, color: "#94A3B8", textTransform: "uppercase", letterSpacing: "0.06em" }}>
            Total Task
          </Typography>
          <Typography sx={{ fontSize: 20, fontWeight: 700, color: "#1E293B", letterSpacing: -0.5, mt: 0.25 }}>
            {total}
          </Typography>
        </Paper>

        {/* Aktif */}
        <Paper
          variant="outlined"
          sx={{ flex: 1, p: 1.5, borderRadius: 2, borderColor: "#E2E8F0" }}
        >
          <Typography sx={{ fontSize: 10, fontWeight: 600, color: "#94A3B8", textTransform: "uppercase", letterSpacing: "0.06em" }}>
            Task Aktif
          </Typography>
          <Typography sx={{ fontSize: 20, fontWeight: 700, color: "#2563EB", letterSpacing: -0.5, mt: 0.25 }}>
            {active}
          </Typography>
        </Paper>

        {/* Selesai */}
        <Paper
          variant="outlined"
          sx={{ flex: 1, p: 1.5, borderRadius: 2, borderColor: "#E2E8F0" }}
        >
          <Typography sx={{ fontSize: 10, fontWeight: 600, color: "#94A3B8", textTransform: "uppercase", letterSpacing: "0.06em" }}>
            Task Selesai
          </Typography>
          <Typography sx={{ fontSize: 20, fontWeight: 700, color: "#16A34A", letterSpacing: -0.5, mt: 0.25 }}>
            {done}
          </Typography>
        </Paper>
      </Stack>

      {/* ── Filter bar ── */}
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          gap: 1,
          mb: 1.5,
          p: 1.25,
          bgcolor: "#fff",
          border: "1px solid #E2E8F0",
          borderRadius: 2,
        }}
      >
        <Typography sx={{ fontSize: 11, fontWeight: 500, color: "#94A3B8", mr: 0.5 }}>
          Filter
        </Typography>
        <FilterBtn label="Semua"  active={filter === "SEMUA"}   onClick={() => setFilter("SEMUA")} />
        <FilterBtn label="Aktif"  active={filter === "AKTIF"}   onClick={() => setFilter("AKTIF")} />
        <FilterBtn label="Selesai" active={filter === "SELESAI"} onClick={() => setFilter("SELESAI")} />
      </Box>

      {/* ── Empty state ── */}
      {filteredTasks.length === 0 && (
        <Alert
          severity="info"
          sx={{ fontSize: 12, borderRadius: 2, mb: 1.5 }}
        >
          Tidak ada task untuk ditampilkan.
        </Alert>
      )}

      {/* ── Daftar Task ── */}
      <Paper
        variant="outlined"
        sx={{ borderRadius: 2, borderColor: "#E2E8F0", overflow: "hidden" }}
      >
        {/* Header tabel */}
        <Box
          sx={{
            px: 2,
            py: 1.25,
            borderBottom: "1px solid #F1F5F9",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <Typography sx={{ fontSize: 12, fontWeight: 600, color: "#1E293B" }}>
            Daftar Task
          </Typography>
          <Typography sx={{ fontSize: 10, color: "#94A3B8" }}>
            Menampilkan {filteredTasks.length} task
          </Typography>
        </Box>

        {/* ── Task aktif ── */}
        {activeTasks.map((task) => {
          const overdue = isOverdue(task.dueDate, task.done);
          return (
            <Box
              key={task.id}
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 1,
                px: 2,
                py: 1,
                borderBottom: "1px solid #F8FAFC",
                "&:hover": { bgcolor: "#FAFBFC" },
              }}
            >
              {/* Dot warna priority */}
              <Box
                sx={{
                  width: 6,
                  height: 6,
                  borderRadius: "50%",
                  bgcolor: priorityDotColor(task.priority),
                  flexShrink: 0,
                }}
              />

              {/* Checkbox toggle — logic tidak diubah */}
              <Checkbox
                checked={task.done}
                onChange={() => toggleTask(task.id)}
                size="small"
                sx={{
                  p: 0.5,
                  color: "#CBD5E1",
                  "&.Mui-checked": { color: "#2563EB" },
                }}
              />

              {/* Info task */}
              <Box sx={{ flex: 1, minWidth: 0 }}>
                {/* Judul — bisa diklik ke detail */}
                <Typography
                  onClick={() => navigate(`/task/${task.id}`)}
                  sx={{
                    fontSize: 12,
                    fontWeight: 500,
                    color: "#1E293B",
                    cursor: "pointer",
                    textDecoration: task.done ? "line-through" : "none",
                    "&:hover": { color: "#2563EB" },
                  }}
                >
                  {task.title}
                </Typography>

                {/* Chip-chip di bawah judul */}
                <Stack direction="row" spacing={0.5} mt={0.5} flexWrap="wrap">
                  {/* Priority chip */}
                  <Chip
                    label={task.priority}
                    size="small"
                    sx={{
                      height: 18,
                      fontSize: 10,
                      fontWeight: 500,
                      borderRadius: 0.75,
                      ...priorityChipSx(task.priority),
                    }}
                  />

                  {/* Category chip — satu chip per kategori */}
                  {task.category?.map((cat) => (
                    <Chip
                      key={cat}
                      label={cat}
                      size="small"
                      sx={{
                        height: 18,
                        fontSize: 10,
                        fontWeight: 500,
                        borderRadius: 0.75,
                        bgcolor: "#F1F5F9",
                        color: "#475569",
                      }}
                    />
                  ))}

                  {/* Status chip */}
                  <Chip
                    label="Aktif"
                    size="small"
                    sx={{
                      height: 18,
                      fontSize: 10,
                      fontWeight: 500,
                      borderRadius: 0.75,
                      bgcolor: "#EFF6FF",
                      color: "#3B82F6",
                    }}
                  />

                  {/* Deadline + overdue */}
                  {task.dueDate && (
                    <Typography
                      component="span"
                      sx={{
                        fontSize: 10,
                        color: overdue ? "#EF4444" : "#94A3B8",
                        alignSelf: "center",
                      }}
                    >
                      · {task.dueDate}
                      {overdue && " · overdue"}
                    </Typography>
                  )}
                </Stack>
              </Box>

              {/* Tombol aksi */}
              <Box sx={{ display: "flex", gap: 0.25, flexShrink: 0 }}>
                <IconButton
                  size="small"
                  onClick={() => navigate(`/task/edit/${task.id}`)}
                  sx={{
                    color: "#CBD5E1",
                    "&:hover": { bgcolor: "#F1F5F9", color: "#64748B" },
                  }}
                >
                  <EditIcon sx={{ fontSize: 14 }} />
                </IconButton>
                <IconButton
                  size="small"
                  onClick={() => deleteTask(task.id)}
                  sx={{
                    color: "#CBD5E1",
                    "&:hover": { bgcolor: "#FEF2F2", color: "#EF4444" },
                  }}
                >
                  <DeleteIcon sx={{ fontSize: 14 }} />
                </IconButton>
              </Box>
            </Box>
          );
        })}

        {/* ── Divider section selesai ── */}
        {doneTasks.length > 0 && (
          <Box
            sx={{
              px: 2,
              py: 0.75,
              bgcolor: "#FAFBFC",
              borderTop: "1px solid #F1F5F9",
              borderBottom: "1px solid #F1F5F9",
            }}
          >
            <Typography
              sx={{
                fontSize: 10,
                fontWeight: 600,
                textTransform: "uppercase",
                letterSpacing: "0.07em",
                color: "#CBD5E1",
              }}
            >
              Selesai · {doneTasks.length}
            </Typography>
          </Box>
        )}

        {/* ── Task selesai ── */}
        {doneTasks.map((task) => (
          <Box
            key={task.id}
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 1,
              px: 2,
              py: 1,
              opacity: 0.5,
              borderBottom: "1px solid #F8FAFC",
              "&:last-child": { borderBottom: "none" },
              "&:hover": { bgcolor: "#FAFBFC" },
            }}
          >
            <Box
              sx={{
                width: 6,
                height: 6,
                borderRadius: "50%",
                bgcolor: priorityDotColor(task.priority),
                flexShrink: 0,
              }}
            />

            <Checkbox
              checked={task.done}
              onChange={() => toggleTask(task.id)}
              size="small"
              sx={{
                p: 0.5,
                color: "#CBD5E1",
                "&.Mui-checked": { color: "#2563EB" },
              }}
            />

            <Box sx={{ flex: 1, minWidth: 0 }}>
              <Typography
                sx={{
                  fontSize: 12,
                  fontWeight: 400,
                  color: "#CBD5E1",
                  textDecoration: "line-through",
                }}
              >
                {task.title}
              </Typography>

              <Stack direction="row" spacing={0.5} mt={0.5} flexWrap="wrap">
                <Chip
                  label={task.priority}
                  size="small"
                  sx={{
                    height: 18,
                    fontSize: 10,
                    fontWeight: 500,
                    borderRadius: 0.75,
                    ...priorityChipSx(task.priority),
                  }}
                />
                {task.category?.map((cat) => (
                  <Chip
                    key={cat}
                    label={cat}
                    size="small"
                    sx={{
                      height: 18,
                      fontSize: 10,
                      fontWeight: 500,
                      borderRadius: 0.75,
                      bgcolor: "#F1F5F9",
                      color: "#475569",
                    }}
                  />
                ))}
                <Chip
                  label="Selesai"
                  size="small"
                  sx={{
                    height: 18,
                    fontSize: 10,
                    fontWeight: 500,
                    borderRadius: 0.75,
                    bgcolor: "#F0FDF4",
                    color: "#16A34A",
                  }}
                />
              </Stack>
            </Box>

            <IconButton
              size="small"
              onClick={() => deleteTask(task.id)}
              sx={{
                color: "#CBD5E1",
                "&:hover": { bgcolor: "#FEF2F2", color: "#EF4444" },
              }}
            >
              <DeleteIcon sx={{ fontSize: 14 }} />
            </IconButton>
          </Box>
        ))}
      </Paper>
    </Box>
  );
}
