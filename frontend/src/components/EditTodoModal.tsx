"use client";

import { useState } from "react";
import { Modal, Button, TextInput, Autocomplete, Stack, ActionIcon, Tooltip } from "@mantine/core";
import { DateTimePicker } from "@mantine/dates";
import { IconPencil } from "@tabler/icons-react";
import { useRouter } from "next/navigation";
import { Todo } from "../types";
import { toast } from "@/utils/toast";
// IMPORT BARU
import { toLocalISOString } from "@/utils/date";
import { api } from "@/services/api";

interface EditTodoModalProps {
  todo: Todo;
}

export default function EditTodoModal({ todo }: EditTodoModalProps) {
  const router = useRouter();
  const [opened, setOpened] = useState(false);
  const [loading, setLoading] = useState(false);

  const dataKategori = ['Work', 'Personal', 'Health', 'Urgent'];
  
  const [title, setTitle] = useState(todo.title);
  const [category, setCategory] = useState<string>(todo.category || "");
  const [dueDate, setDueDate] = useState<Date | null>(todo.due_date ? new Date(todo.due_date) : null);
  const [estimate, setEstimate] = useState(todo.estimated_time || "");

  // FUNGSI DUPLIKAT DIHAPUS

  const handleSave = async () => {
    setLoading(true);
    try {
      await api.updateTodo(todo.id, {
        title: title,
        category: category,
        due_date: toLocalISOString(dueDate),
        estimated_time: estimate,
      });

      toast.success("Task updated successfully!");
      setOpened(false);
      router.refresh();
    } catch (error) {
      toast.error("Failed to update task details");
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Tooltip label="Edit Task">
        <ActionIcon variant="subtle" color="blue" onClick={() => setOpened(true)}>
            <IconPencil size={18} />
        </ActionIcon>
      </Tooltip>

      <Modal 
        opened={opened} 
        onClose={() => setOpened(false)} 
        title="Edit Task Details" 
        centered
        styles={{ body: { overflow: 'visible' } }} 
      >
        <Stack gap="md">
          
          <TextInput
            label="Task Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
          
          <Autocomplete
            label="Task Category"
            placeholder="Select or type your own..."
            data={dataKategori}
            value={category}
            onChange={setCategory}
            comboboxProps={{ position: 'bottom', middlewares: { flip: false, shift: true } }}
          />

          <DateTimePicker
            label="Deadline"
            value={dueDate}
            // PERBAIKAN: Tipe data yang aman
            onChange={(val) => setDueDate(val ? new Date(val): null)}
            clearable
            popoverProps={{ position: 'bottom-start' }} 
          />

          <TextInput
            label="Estimated Time"
            value={estimate}
            onChange={(e) => setEstimate(e.target.value)}
          />

          <Button onClick={handleSave} loading={loading}>
            Save Changes
          </Button>
        </Stack>
      </Modal>
    </>
  );
}