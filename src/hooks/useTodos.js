import { useEffect, useState } from 'react'

const STORAGE_KEY = 'gorevlerim-todos'

function loadTodos() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

function createId() {
  return crypto.randomUUID()
}

export function useTodos() {
  const [todos, setTodos] = useState(() => loadTodos())

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(todos))
  }, [todos])

  function addTodo(values) {
    const now = new Date().toISOString()
    const todo = {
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

  function updateTodo(id, values) {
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

  function toggleTodo(id) {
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

  function deleteTodo(id) {
    setTodos((prev) => prev.filter((todo) => todo.id !== id))
  }

  function clearCompleted() {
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
