import { useId, useState, type FormEvent } from 'react'
import type { Todo, TodoFormValues, TodoPriority } from '../Interfaces/Todo'

interface TodoFormProps {
  initialValues?: Todo
  submitLabel: string
  onSubmit: (values: TodoFormValues) => void
  onCancel?: () => void
}

const emptyValues: TodoFormValues = {
  title: '',
  description: '',
  priority: 'medium',
}

export function TodoForm({
  initialValues,
  submitLabel,
  onSubmit,
  onCancel,
}: TodoFormProps) {
  const titleId = useId()
  const descriptionId = useId()
  const priorityId = useId()
  const errorId = useId()

  const [values, setValues] = useState<TodoFormValues>({
    title: initialValues?.title ?? emptyValues.title,
    description: initialValues?.description ?? emptyValues.description,
    priority: initialValues?.priority ?? emptyValues.priority,
  })
  const [error, setError] = useState('')
  const [showError, setShowError] = useState(false)

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const title = values.title.trim()

    if (!title) {
      setError('Görev başlığı zorunludur.')
      setShowError(true)
      return
    }

    if (title.length < 2) {
      setError('Başlık en az 2 karakter olmalıdır.')
      setShowError(true)
      return
    }

    onSubmit({
      title,
      description: values.description.trim(),
      priority: values.priority,
    })

    if (!initialValues) {
      setValues(emptyValues)
    }
    setError('')
    setShowError(false)
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="space-y-4 rounded-2xl border border-teal-900/10 bg-white p-5 shadow-sm"
      aria-labelledby="todo-form-heading"
    >
      <h2 id="todo-form-heading" className="font-display text-lg font-semibold text-slate-900">
        {initialValues ? 'Görevi güncelle' : 'Yeni görev ekle'}
      </h2>

      <div className="flex flex-col gap-1">
        <label htmlFor={titleId} className="text-sm font-medium text-slate-700">
          Başlık <span aria-hidden="true" className="text-rose-600">*</span>
        </label>
        <input
          id={titleId}
          name="title"
          type="text"
          required
          minLength={2}
          maxLength={120}
          enterKeyHint="next"
          value={values.title}
          aria-invalid={showError || undefined}
          aria-describedby={showError ? errorId : undefined}
          onChange={(event) => {
            setValues((prev) => ({ ...prev, title: event.target.value }))
            if (showError && event.target.value.trim()) {
              setShowError(false)
              setError('')
            }
          }}
          className={`w-full rounded-xl border bg-slate-50 px-3 py-2.5 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-teal-600 focus:bg-white focus-visible:outline focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-teal-600 ${
            showError ? 'border-rose-500' : 'border-slate-200'
          }`}
          placeholder="Örn. Proje ödevini tamamla"
        />
        {showError && (
          <p id={errorId} role="alert" className="text-sm text-rose-700">
            {error}
          </p>
        )}
      </div>

      <div className="flex flex-col gap-1">
        <label htmlFor={descriptionId} className="text-sm font-medium text-slate-700">
          Açıklama
        </label>
        <textarea
          id={descriptionId}
          name="description"
          rows={3}
          maxLength={500}
          value={values.description}
          onChange={(event) =>
            setValues((prev) => ({ ...prev, description: event.target.value }))
          }
          className="w-full resize-y rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-teal-600 focus:bg-white focus-visible:outline focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-teal-600"
          placeholder="İsteğe bağlı notlar..."
        />
      </div>

      <fieldset className="space-y-2">
        <legend className="text-sm font-medium text-slate-700">Öncelik</legend>
        <div className="flex flex-wrap gap-2" role="radiogroup" aria-labelledby={priorityId}>
          <span id={priorityId} className="sr-only">
            Öncelik seçimi
          </span>
          {(
            [
              { value: 'low', label: 'Düşük' },
              { value: 'medium', label: 'Orta' },
              { value: 'high', label: 'Yüksek' },
            ] as const
          ).map((option) => (
            <label
              key={option.value}
              className={`cursor-pointer rounded-lg border px-3 py-2 text-sm font-medium transition ${
                values.priority === option.value
                  ? 'border-teal-700 bg-teal-700 text-white'
                  : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-teal-300'
              }`}
            >
              <input
                type="radio"
                name="priority"
                value={option.value}
                checked={values.priority === option.value}
                onChange={() =>
                  setValues((prev) => ({
                    ...prev,
                    priority: option.value as TodoPriority,
                  }))
                }
                className="sr-only"
              />
              {option.label}
            </label>
          ))}
        </div>
      </fieldset>

      <div className="flex flex-wrap gap-2 pt-1">
        <button
          type="submit"
          className="rounded-xl bg-teal-700 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-teal-800 focus-visible:outline focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-teal-700"
        >
          {submitLabel}
        </button>
        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 focus-visible:outline focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-slate-400"
          >
            İptal
          </button>
        )}
      </div>
    </form>
  )
}
