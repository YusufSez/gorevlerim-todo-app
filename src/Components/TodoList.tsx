import type { Todo } from '../Interfaces/Todo'
import { TodoItem } from './TodoItem'

interface TodoListProps {
  todos: Todo[]
  onToggle: (id: string) => void
  onEdit: (todo: Todo) => void
  onDelete: (id: string) => void
}

export function TodoList({ todos, onToggle, onEdit, onDelete }: TodoListProps) {
  if (todos.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-teal-900/20 bg-white/60 px-6 py-12 text-center">
        <p className="font-display text-lg font-semibold text-slate-800">Henüz görev yok</p>
        <p className="mt-1 text-sm text-slate-500">
          Yukarıdaki formdan ilk görevinizi ekleyerek başlayın.
        </p>
      </div>
    )
  }

  return (
    <ul className="space-y-3" aria-label="Görev listesi">
      {todos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onToggle={onToggle}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </ul>
  )
}
