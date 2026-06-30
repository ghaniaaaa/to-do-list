import { Container, Title, Stack, Text, Divider, Box, Badge } from "@mantine/core";
import TodoCard from "../../components/TodoCard";
import { Todo } from "../../types";
import { groupTodosByDate } from "../../utils/groupTodos";
import { api } from "@/services/api";

// Fetch data khusus yang SUDAH SELESAI (completed=true)
async function getHistoryTodos() {
  return await api.getTodos(true);
}

export default async function HistoryPage() {
  const todos: Todo[] = await getHistoryTodos();
  
  // Panggil fungsi grouping kita tadi
  const groupedTodos = groupTodosByDate(todos);

  return (
    <Container size="sm" py="xl">
      <Title order={1} mb="lg" ta="center">List of Accomplishments</Title>

      {/* Tampilkan pesan kalau belum ada history */}
      {todos.length === 0 && (
        <Text c="dimmed" ta="center" mt="xl">
          Belum ada tugas yang selesai. Yuk selesaikan satu hari ini! 💪
        </Text>
      )}

      {/* Loop Object Grouping */}
      <Stack gap="xl">
        {Object.entries(groupedTodos).map(([date, items]) => (
          <Box key={date}>
            {/* Header Tanggal */}
            <Divider 
                my="sm" 
                label={
                    <Badge variant="light" size="lg" color="gray">
                        {date}
                    </Badge>
                } 
                labelPosition="center" 
            />
            
            {/* List Tugas pada tanggal tersebut */}
            <Stack gap="sm">
              {items.map((todo) => (
                // Kita reuse TodoCard, tapi karena ini history, 
                // mungkin nanti kita disable edit/hapus kalau mau (opsional)
                <TodoCard key={todo.id} todo={todo} />
              ))}
            </Stack>
          </Box>
        ))}
      </Stack>
    </Container>
  );
}