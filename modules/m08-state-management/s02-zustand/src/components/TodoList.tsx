'use client'

import { useTodoStore, visibleTodos } from '@/stores/todoStore'
import TodoItem from './TodoItem'
import styles from './Todo.module.css'

export default function TodoList() {
  const todos = useTodoStore((state) => state.todos)
  const filter = useTodoStore((state) => state.filter)
  const shown = visibleTodos(todos, filter)

  if (shown.length === 0) return <p className={styles.empty}>Nothing to show.</p>

  return (
    <ul className={styles.list}>
      {shown.map((todo) => (
        <TodoItem key={todo.id} todo={todo} />
      ))}
    </ul>
  )
}
