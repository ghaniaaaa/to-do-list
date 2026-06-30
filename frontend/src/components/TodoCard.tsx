"use client";

import { Card, Text, Badge, Group, Checkbox, ActionIcon, Tooltip } from "@mantine/core";
import { IconTrash, IconGripVertical } from "@tabler/icons-react";
import { Todo } from "../types";
import { useRouter } from "next/navigation"; // 1. Buat refresh halaman
import { notifications } from "@mantine/notifications"; // 2. Buat notifikasi
import { modals } from "@mantine/modals";
import { toast } from "@/utils/toast";
import { formatDate } from "@/utils/date";
import confetti from "canvas-confetti";
import EditTodoModal from "./EditTodoModal";
import { api } from "@/services/api";

interface TodoCardProps {
  todo: Todo;
}

export default function TodoCard({ todo }: TodoCardProps) {
  const router = useRouter(); // Hook buat kontrol navigasi

  // Fungsi buat update status todo (selesai/belum selesai)
  const handleCheck = async () => {
    try {
      await api.updateTodo(todo.id, {
        is_completed: !todo.is_completed
      });
      // Tampilkan confetti & notifikasi kalau selesai
      if (!todo.is_completed){
        confetti({ particleCount: 100, spread: 70, origin: {y: 0.6}});
        toast.success("Congratulations on completing the task!");
      } else {
        toast.info("Task marked as incomplete.");
      }
      router.refresh(); // Refresh halaman biar data terbaru muncul
    } catch (error) {
      console.error("Error updating task status:", error);
      toast.error("Failed to update task status.");
    }
  };

  // Fungsi buat delete todo
  const openDeleteModal = () => modals.openConfirmModal({
    title: 'Delete Task',
    children: (
      <Text size="sm">
        Are you sure you want to delete this task?
      </Text>
    ),
    labels: { confirm: "Yes", cancel: "Cancel" },
    confirmProps: {color: "red"},
    onConfirm: async () => {
      try {
        await api.deleteTodo(todo.id);
        toast.success("Task deleted successfully.");
        router.refresh();
      } catch (error) {
        toast.error("Failed to delete task.");
        console.error("Error deleting task:", error);
      }
    },
  });

  // Fungsi buat dapetin warna badge berdasarkan kategori
  const getCategoryColor = (category?: string) => {
    switch (category?.toLowerCase()) {
      case "work": return "blue";
      case "personal": return "violet";
      case "health": return "teal";
      case "urgent": return "red";
      default: return "gray"; // Default color kalau kategori gak ada atau gak dikenali
    }
  };

  return (
    <Card shadow="sm" padding="lg" radius="md" withBorder mb="sm" style={{ 
        opacity: todo.is_completed ? 0.6 : 1, // Kalau selesai, agak transparan
        transition: 'all 0.3s ease' // Animasi halus
    }}>
      <Group justify="space-between" align="start" wrap="nowrap">
        <Group wrap="nowrap">
          <IconGripVertical size={20} style={{ cursor: "grab", color: "#999" }} />
          <Checkbox 
            checked={todo.is_completed} 
            onChange={handleCheck} // <-- Pasang fungsi handleCheck disini
            size="md"
            radius="xl"
            style={{ cursor: "pointer" }}
          />
          
          <div>
            <Text fw={500} td={todo.is_completed ? "line-through" : "none"} c={todo.is_completed ? "dimmed" : ""}>
              {todo.title}
            </Text>
            
            <Group gap="xs" mt={5}>
              {todo.estimated_time && (
                <Text size="xs" c="dimmed">⏳ {todo.estimated_time}</Text>
              )}
              {todo.due_date && (
                // Tampilkan format tanggal yang lebih manusiawi
                <Text size="xs" c="dimmed">📅 {formatDate(todo.due_date)}</Text>
              )}
            </Group>
          </div>
        </Group>

        <Group>
            {todo.category && (
                <Badge color={getCategoryColor(todo.category)} variant="light">
                {todo.category}
                </Badge>
            )}

          <Group gap={5}>
            <EditTodoModal todo={todo} /> 
            <Tooltip label="Delete Task" position="top">
                <ActionIcon 
                    variant="subtle" 
                    color="red" 
                    onClick={openDeleteModal}> 
                  <IconTrash size={18} />
              </ActionIcon>
            </Tooltip>
          </Group>
        </Group>
      </Group>
    </Card>
  );
}