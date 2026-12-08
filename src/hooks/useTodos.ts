import { useEffect, useState } from 'react'
import type { Todo, TodoFormValues } from '../Interfaces/Todo'

const STORAGE_KEY = 'gorevlerim-todos'

function loadTodos(): Todo[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw) as Todo[]
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

function createId(): string {
  return crypto.randomUUID()
}

export function useTodos() {
  const [todos, setTodos] = useState<Todo[]>(() => loadTodos())

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(todos))
  }, [todos])

  function addTodo(values: TodoFormValues): void {
    const now = new Date().toISOString()
    const todo: Todo = {
      id: createId(),
      title: values.title.trim(),
      description: values.description.trim(),
      completed: false,
      priority: values.priority,
      createdAt: now,
      updatedAt: now,
    }
    setTodos((prev) => [todo, ...prev])
  }

  function updateTodo(id: string, values: TodoFormValues): void {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id
          ? {
              ...todo,
              title: values.title.trim(),
              description: values.description.trim(),
              priority: values.priority,
              updatedAt: new Date().toISOString(),
            }
          : todo,
      ),
    )
  }

  function toggleTodo(id: string): void {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id
          ? {
              ...todo,
              completed: !todo.completed,
              updatedAt: new Date().toISOString(),
            }
          : todo,
      ),
    )
  }

  function deleteTodo(id: string): void {
    setTodos((prev) => prev.filter((todo) => todo.id !== id))
  }

  function clearCompleted(): void {
    setTodos((prev) => prev.filter((todo) => !todo.completed))
  }

  return {
    todos,
    addTodo,
    updateTodo,
    toggleTodo,
    deleteTodo,
    clearCompleted,
  }
}
