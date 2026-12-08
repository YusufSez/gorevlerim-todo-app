import { useMemo, useState } from 'react'
import { TodoForm } from '../Components/TodoForm'
import { TodoList } from '../Components/TodoList'
import { useTodos } from '../hooks/useTodos'
import type { Todo } from '../Interfaces/Todo'

type Filter = 'all' | 'active' | 'completed'

export function HomePage() {
  const { todos, addTodo, updateTodo, toggleTodo, deleteTodo, clearCompleted } =
    useTodos()
  const [editingTodo, setEditingTodo] = useState<Todo | null>(null)
  const [filter, setFilter] = useState<Filter>('all')

  const filteredTodos = useMemo(() => {
    if (filter === 'active') return todos.filter((todo) => !todo.completed)
    if (filter === 'completed') return todos.filter((todo) => todo.completed)
    return todos
  }, [todos, filter])

  const stats = useMemo(
    () => ({
      total: todos.length,
      active: todos.filter((todo) => !todo.completed).length,
      completed: todos.filter((todo) => todo.completed).length,
    }),
    [todos],
  )

  return (
    <div className="space-y-6">
      <section className="animate-rise">
        <p className="text-sm font-medium uppercase tracking-[0.16em] text-teal-800/70">
          React · LocalStorage · CRUD
        </p>
        <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
          Günlük görevlerini yönet
        </h1>
        <p className="mt-2 max-w-xl text-slate-600">
          Ekle, listele, güncelle ve sil. Verilerin tarayıcında LocalStorage ile saklanır.
        </p>
      </section>

      <section aria-label="Görev formu" className="animate-rise delay-1">
        {editingTodo ? (
          <TodoForm
            key={editingTodo.id}
            initialValues={editingTodo}
            submitLabel="Değişiklikleri kaydet"
            onSubmit={(values) => {
              updateTodo(editingTodo.id, values)
              setEditingTodo(null)
            }}
            onCancel={() => setEditingTodo(null)}
          />
        ) : (
          <TodoForm submitLabel="Görev ekle" onSubmit={addTodo} />
        )}
      </section>

      <section aria-label="Görev listesi ve filtreler" className="space-y-4 animate-rise delay-2">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filtreler">
            {(
              [
                { id: 'all', label: `Tümü (${stats.total})` },
                { id: 'active', label: `Aktif (${stats.active})` },
                { id: 'completed', label: `Tamamlanan (${stats.completed})` },
              ] as const
            ).map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setFilter(item.id)}
                aria-pressed={filter === item.id}
                className={`rounded-lg px-3 py-1.5 text-sm font-medium transition ${
                  filter === item.id
                    ? 'bg-slate-900 text-white'
                    : 'bg-white text-slate-600 ring-1 ring-slate-200 hover:bg-slate-50'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          {stats.completed > 0 && (
            <button
              type="button"
              onClick={clearCompleted}
              className="text-sm font-medium text-rose-700 underline-offset-2 hover:underline"
            >
              Tamamlananları temizle
            </button>
          )}
        </div>

        <TodoList
          todos={filteredTodos}
          onToggle={toggleTodo}
          onEdit={setEditingTodo}
          onDelete={deleteTodo}
        />
      </section>
    </div>
  )
}
