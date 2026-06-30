import { Todo } from "@/types";

// Alamat fastapi
const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:8000";

const headers = {"Content-Type": "application/json"};

export const api = {
    // Ambil semua todo (default: belum selesai)
    getTodos: async(completed: boolean = false):Promise<Todo[]> => {
        const res = await fetch(`${API_URL}/todos/?completed=${completed}`,{
            cache: "no-store"
        });
        if (!res.ok) throw new Error("Failed to fetch todos");
        return res.json();
    },
    // Buat todo baru
    createTodo: async (data:any): Promise<Todo> => {
        const res = await fetch(`${API_URL}/todos/`, {
            method: "POST",
            headers,
            body: JSON.stringify(data),
        });
        if (!res.ok) throw new Error("Failed to create todo");
        return res.json();
    },
    // Update todo by ID
    updateTodo: async(id: number, data:any): Promise<Todo> => {
        const res = await fetch(`${API_URL}/todos/${id}`, {
            method: "PUT",
            headers,
            body: JSON.stringify(data),
        });
        if (!res.ok) throw new Error("Failed to update todo");
        return res.json();
    },
    // Delete todo by ID
    deleteTodo: async(id: number): Promise<void> => {
        const res = await fetch(`${API_URL}/todos/${id}`, {
            method: "DELETE",
        });
        if (!res.ok) throw new Error("Failed to delete todo");
    },

    reorderTodos: async(updates: {id: number; position: number}[]): Promise<void> => {
        const res = await fetch(`${API_URL}/todos/reorder/`,{
            method: "PUT",
            headers,
            body: JSON.stringify(updates),
        });
        if (!res.ok) throw new Error("Failed to reorder todos");
    }
};