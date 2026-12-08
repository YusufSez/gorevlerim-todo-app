import type { Todo } from '../Interfaces/Todo'

interface TodoItemProps {
  todo: Todo
  onToggle: (id: string) => void
  onEdit: (todo: Todo) => void
  onDelete: (id: string) => void
}

const priorityLabel: Record<Todo['priority'], string> = {
  low: 'Düşük',
  medium: 'Orta',
  high: 'Yüksek',
}

const priorityClass: Record<Todo['priority'], string> = {
  low: 'bg-slate-100 text-slate-700',
  medium: 'bg-amber-100 text-amber-900',
  high: 'bg-rose-100 text-rose-800',
}

export function TodoItem({ todo, onToggle, onEdit, onDelete }: TodoItemProps) {
  const titleId = `todo-title-${todo.id}`

  return (
    <li className="animate-fade-in rounded-2xl border border-teal-900/10 bg-white p-4 shadow-sm transition hover:border-teal-700/20">
      <div className="flex items-start gap-3">
        <input
          id={`todo-check-${todo.id}`}
          type="checkbox"
          checked={todo.completed}
          onChange={() => onToggle(todo.id)}
          aria-labelledby={titleId}
          className="mt-1 h-4 w-4 accent-teal-700"
        />

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <h3
              id={titleId}
              className={`font-semibold text-slate-900 ${
                todo.completed ? 'text-slate-400 line-through' : ''
              }`}
            >
              {todo.title}
            </h3>
            <span
              className={`rounded-md px-2 py-0.5 text-xs font-medium ${priorityClass[todo.priority]}`}
            >
              {priorityLabel[todo.priority]}
            </span>
          </div>

          {todo.description && (
            <p
              className={`mt-1 text-sm ${
                todo.completed ? 'text-slate-400 line-through' : 'text-slate-600'
              }`}
            >
              {todo.description}
            </p>
          )}

          <p className="mt-2 text-xs text-slate-400">
            Güncellendi:{' '}
            {new Date(todo.updatedAt).toLocaleString('tr-TR', {
              dateStyle: 'short',
              timeStyle: 'short',
            })}
          </p>
        </div>

        <div className="flex shrink-0 flex-col gap-1 sm:flex-row">
          <button
            type="button"
            onClick={() => onEdit(todo)}
            className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-50 focus-visible:outline focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-teal-600"
          >
            Düzenle
          </button>
          <button
            type="button"
            onClick={() => {
              if (window.confirm(`"${todo.title}" silinsin mi?`)) {
                onDelete(todo.id)
              }
            }}
            className="rounded-lg border border-rose-200 px-3 py-1.5 text-xs font-semibold text-rose-700 transition hover:bg-rose-50 focus-visible:outline focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-rose-500"
          >
            Sil
          </button>
        </div>
      </div>
    </li>
  )
}
