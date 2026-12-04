'use client'

import { useTodoStore } from '@/stores/todoStore'

export default function TodoCounter() {
  const remaining = useTodoStore(
    (state) => state.todos.filter((todo) => !todo.completed).length,
  )

  return (
    <p>
      {remaining} {remaining === 1 ? 'todo' : 'todos'} left
    </p>
  )
}
