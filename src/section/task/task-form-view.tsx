import { useEffect } from "react";
import { Box, Paper, Typography } from "@mui/material";
import { useNavigate, useParams } from "react-router-dom";

import TaskForm from "./components/task-form";
import type { TaskSchemaType } from "./utils/task-schema";
import { useTasks } from "./context/TaskContext";
import type { ITask } from "../../types/task";

// Logic sama persis dengan aslinya — hanya wrapper Paper yang diubah tampilannya
export default function TaskFormView() {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const { tasks, addTask, updateTask } = useTasks();

  const isEditMode = !!id;
  const existingTask = isEditMode ? tasks.find((task) => task.id === id) : undefined;

  useEffect(() => {
    if (isEditMode && !existingTask) {
      navigate("/404", { replace: true });
    }
  }, [isEditMode, existingTask, navigate]);

  if (isEditMode && !existingTask) return null;

  const handleSubmit = (values: TaskSchemaType) => {
    if (isEditMode && existingTask) {
      updateTask(existingTask.id, values);
    } else {
      const newTask: ITask = {
        id: Date.now().toString(),
        title: values.title,
        priority: values.priority,
        category: values.category,
        done: false,
        createdAt: Date.now(),
        dueDate: values.dueDate,
      };
      addTask(newTask);
    }
    navigate("/");
  };

  return (
    // Box luar: push ke tengah dan kasih background
    <Box sx={{ maxWidth: 640, mx: "auto" }}>
      <Paper
        variant="outlined"
        sx={{
          p: 3,
          borderRadius: 2,
          borderColor: "#E2E8F0",
          bgcolor: "#fff",
        }}
      >
        {/* Header form */}
        <Box sx={{ mb: 2.5, pb: 2, borderBottom: "1px solid #F1F5F9" }}>
          <Typography
            sx={{
              fontSize: 14,
              fontWeight: 700,
              color: "#1E293B",
              letterSpacing: -0.2,
            }}
          >
            {isEditMode ? "Edit Task" : "Tambah Task Baru"}
          </Typography>
          <Typography sx={{ fontSize: 11, color: "#94A3B8", mt: 0.5 }}>
            {isEditMode
              ? "Ubah informasi task yang sudah ada"
              : "Isi detail task yang ingin kamu tambahkan"}
          </Typography>
        </Box>

        {/* Form component — tidak diubah sama sekali */}
        <TaskForm
          onSubmit={handleSubmit}
          onCancel={() => navigate("/")}
          submitLabel={isEditMode ? "Simpan Perubahan" : "Tambah Tugas"}
          initialValues={
            existingTask
              ? {
                  title: existingTask.title,
                  priority: existingTask.priority,
                  category: existingTask.category,
                  dueDate: existingTask.dueDate,
                }
              : undefined
          }
        />
      </Paper>
    </Box>
  );
}
