"use client";

import { useState, useEffect } from "react";
import { DragDropContext, Droppable, Draggable, DropResult } from "@hello-pangea/dnd";
import { Stack, TextInput, Group, Text } from "@mantine/core"; // Import Group & TextInput
import { IconSearch, IconMoodEmpty } from "@tabler/icons-react"; // Import Icon
import TodoCard from "./TodoCard";
import AddTodoButton from "./AddTodoButton"; // Import tombol Add disini
import { Todo } from "../types";
import { api } from "@/services/api";

interface TodoListProps {
  initialTodos: Todo[];
}

export default function TodoList({ initialTodos }: TodoListProps) {
  const [todos, setTodos] = useState(initialTodos);
  
  // 1. State untuk pencarian
  const [search, setSearch] = useState("");

  useEffect(() => {
    setTodos(initialTodos);
  }, [initialTodos]);

  // 2. Logic Filter: Ambil tugas yang judul ATAU kategorinya cocok
  const filteredTodos = todos.filter((todo) => 
    todo.title.toLowerCase().includes(search.toLowerCase()) ||
    (todo.category && todo.category.toLowerCase().includes(search.toLowerCase()))
  );

  // Cek apakah user lagi ngetik search?
  const isSearching = search.length > 0;

  // Logic Drag & Drop
  const onDragEnd = async (result: DropResult) => {
    // Kalau lagi searching, jangan bolehin drag & drop (biar index gak kacau)
    if (isSearching) return; 

    const { destination, source } = result;
    if (!destination) return;
    if (destination.index === source.index) return;

    const newTodos = Array.from(todos);
    const [movedItem] = newTodos.splice(source.index, 1);
    newTodos.splice(destination.index, 0, movedItem);

    setTodos(newTodos);

    try {
        const updates = newTodos.map((todo, index) => ({
            id: todo.id,
            position: index
        }));
        await api.reorderTodos(updates);
    } catch (error) {
        console.error("Error updating todo positions:", error);
    }
  };

  return (
    <Stack gap="lg">
      
      {/* --- AREA ATAS: SEARCH BAR & TOMBOL ADD --- */}
      <Group align="center" gap="sm">
        {/* Search Bar (Flex Grow biar menuhin tempat sisa) */}
        <TextInput 
            placeholder="Search tasks by title or category..."
            leftSection={<IconSearch size={16} />}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{ flex: 1 }} // Biar dia lebar
            size="md"
            radius="md"
        />
        
        {/* Tombol Add (Kita set fullWidth=false) */}
        <AddTodoButton isFullWidth={false} />
      </Group>
      {/* ------------------------------------------ */}

      {/* Logic Drag Drop */}
      <DragDropContext onDragEnd={onDragEnd}>
        <Droppable droppableId="todos-list">
          {(provided) => (
            <Stack
              {...provided.droppableProps}
              ref={provided.innerRef}
              gap="sm"
            >
              {/* Render dari FILTERED TODOS, bukan todos mentah */}
              {filteredTodos.map((todo, index) => (
                <Draggable 
                    key={todo.id} 
                    draggableId={todo.id.toString()} 
                    index={index}
                    isDragDisabled={isSearching} // Matikan drag pas lagi search
                >
                  {(provided, snapshot) => (
                    <div
                      ref={provided.innerRef}
                      {...provided.draggableProps}
                      {...provided.dragHandleProps}
                      style={{
                        ...provided.draggableProps.style,
                        opacity: snapshot.isDragging ? 0.8 : 1,
                      }}
                    >
                      <TodoCard todo={todo} />
                    </div>
                  )}
                </Draggable>
              ))}
              {provided.placeholder}
            </Stack>
          )}
        </Droppable>
      </DragDropContext>

      {/* Pesan kalau hasil search kosong */}
      {filteredTodos.length === 0 && isSearching && (
          <Stack align="center" mt="xl" c="dimmed">
              <IconMoodEmpty size={40} />
              <Text>Task with keyword "{search}" not found</Text>
          </Stack>
      )}

    </Stack>
  );
}