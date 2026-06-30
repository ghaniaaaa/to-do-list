export interface Todo {
  id: number;
  title: string;
  category?: string;       // Tanda tanya (?) artinya boleh null/kosong
  due_date?: string;       // Backend kirim tanggal sebagai string ISO
  estimated_time?: string;
  is_completed: boolean;
  completed_at?: string;
  position: number;
}