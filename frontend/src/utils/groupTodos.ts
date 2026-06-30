import { Todo } from "../types";
import { formatDateLong } from "./date";


// Tipe data untuk hasil grouping: { "Senin, 20 Okt": [Todo, Todo], ... }
type GroupedTodos = Record<string, Todo[]>;

export const groupTodosByDate = (todos: Todo[]): GroupedTodos => {
  return todos.reduce((groups: GroupedTodos, todo) => {
    // Ambil tanggal selesainya
    const date = todo.completed_at ? todo.completed_at : new Date().toISOString();
    
    // Format jadi string yang enak dibaca: "Senin, 12 Februari 2024"
    // Kamu bisa ganti formatnya sesuai selera
    const dateKey = formatDateLong(date);

    // Masukkan ke dalam kelompoknya
    if (!groups[dateKey]) {
      groups[dateKey] = [];
    }
    groups[dateKey].push(todo);
    
    return groups;
  }, {});
};