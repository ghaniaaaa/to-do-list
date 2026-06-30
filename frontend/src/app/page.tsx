import { Container, Title, Progress, Text, Group, Stack, Center, ThemeIcon } from "@mantine/core";
import { IconConfetti } from "@tabler/icons-react"; // Import ikon buat hiasan kalau selesai
import TodoList from "../components/TodoList"; 
import { Todo } from "../types";
import { api } from "@/services/api";

async function getTodos() {
  return await api.getTodos(false); // Ambil semua todo yang belum selesai (completed = false)
}

export default async function Home() {
  const todos: Todo[] = await getTodos();

  // 1. URUTKAN: Berdasarkan posisi drag & drop
  const sortedTodos = todos.sort((a, b) => a.position - b.position);

  // 2. HITUNG: Berapa banyak tugas yang belum selesai
  const taskCount = sortedTodos.length;
  
  // Rumus: Tiap 1 tugas mengurangi 10% kebebasan. 
  // Kalau 0 tugas = 100% Free. Kalau 10 tugas = 0% Free.
  const freedomProgress = Math.max(0, 100 - (taskCount * 10)); 
  
  // Tentukan warna bar: Merah (Rendah) -> Kuning (Sedang) -> Hijau (Tinggi)
  const progressColor = taskCount > 5 ? "red" : taskCount > 2 ? "yellow" : "teal";

  return (
    <Container size="sm" px={0}>
      
      {/* --- HEADER --- */}
      <Stack align="center" mb="xl" gap={5}>
        <Title order={1}>To Do List</Title>
      </Stack>

      {/* --- PROGRESS BAR SECTION --- */}
      {/* Hanya muncul kalau ada tugas. Kalau kosong, kita ganti pesan selamat. */}
      {taskCount > 0 ? (
          <div style={{ marginBottom: 30 }}>
            <Group justify="space-between" mb={5}>
                <Text size="xs" fw={700} c="dimmed" tt="uppercase">
                    Progress
                </Text>
                <Text size="xs" fw={700} c={progressColor}>
                    {freedomProgress}% Free
                </Text>
            </Group>
            
            <Progress 
                value={freedomProgress} 
                color={progressColor} 
                size="lg" 
                radius="xl" 
                animated={freedomProgress < 100} // Animasi gerak kalau belum 100%
                striped // Garis-garis biar keren
            />
          </div>
      ) : (
          // Kalo tugas 0 (KOSONG), Tampilkan ini:
          <Stack align="center" mb="xl" mt="md">
             <ThemeIcon size={50} radius="xl" color="green" variant="light">
                <IconConfetti size={30} />
             </ThemeIcon>
             <Text fw={500} c="green">Yay! Semua tugas hari ini beres. 🎉</Text>
          </Stack>
      )}

      {/* --- MAIN LIST --- */}
      {/* TodoList tetap dipanggil biar Search Bar & Tombol Add tetap muncul */}
      <TodoList initialTodos={sortedTodos} />
      
    </Container>
  );
}