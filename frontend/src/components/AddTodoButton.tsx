"use client";

import { useState } from "react";
import { Modal, Button, TextInput, Autocomplete, Stack } from "@mantine/core";
import { DateTimePicker } from "@mantine/dates"; 
import { IconPlus } from "@tabler/icons-react";
import { useRouter } from "next/navigation";
import { toast } from "@/utils/toast";
import { toLocalISOString } from "@/utils/date"; 
import { api } from "@/services/api";

interface AddTodoButtonProps {
  isFullWidth?: boolean;
}

export default function AddTodoButton({isFullWidth = true}: AddTodoButtonProps) {
  const router = useRouter();
  const [opened, setOpened] = useState(false);
  const [loading, setLoading] = useState(false);

  const dataKategori = ['Work', 'Personal', 'Health', 'Urgent'];

  const [title, setTitle] = useState("");
  const [category, setCategory] = useState(""); 
  const [dueDate, setDueDate] = useState<Date | null>(null);
  const [estimate, setEstimate] = useState("");

  // FUNGSI LAMA (toLocalISOString) DIHAPUS DARI SINI KARENA UDAH ADA DI UTILS

  const handleSubmit = async () => {
    if (!title) return toast.error("Title is required.");

    setLoading(true);

    try {
      await api.createTodo({
        title: title,
        category: category,
        due_date: toLocalISOString(dueDate),
        estimated_time: estimate,
        is_completed: false,
        position: 0
      });

      setTitle("");
      setCategory("");
      setDueDate(null);
      setEstimate("");
      setOpened(false);
      toast.success("New task added successfully!");
      router.refresh();
    } catch (error) {
      toast.error("Failed to add new task.");
      console.error(error);
    } finally {
      setLoading(false);
    }
  };
    

  return (
    <>
      <Button 
        leftSection={<IconPlus size={18} />} 
        onClick={() => setOpened(true)}
        fullWidth={isFullWidth} 
        variant="light"
        size="md"
      >
        Add New Task
      </Button>

      <Modal 
        opened={opened} 
        onClose={() => setOpened(false)} 
        title="What do you want to do today?"
        centered
        styles={{ body: { overflow: 'visible' } }}
      >
        <Stack gap="md">
            <TextInput
                label="Task Title"
                placeholder="e.g., Read a book"
                data-autofocus
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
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
                placeholder="Pick date and time"
                value={dueDate}
                // PERBAIKAN: Hapus 'any', gunakan tipe yang benar
                onChange={(val) => setDueDate(val ? new Date(val): null)}
                clearable
                popoverProps={{ position: 'bottom-start' }}
            />

            <TextInput
                label="Estimated Time"
                placeholder="e.g., 2 hours"
                description="Provide an estimate to help plan your day"
                value={estimate}
                onChange={(e) => setEstimate(e.target.value)}
            />

            <Button onClick={handleSubmit} loading={loading} mt="md">
                Save Task
            </Button>
        </Stack>
      </Modal>
    </>
  );
}