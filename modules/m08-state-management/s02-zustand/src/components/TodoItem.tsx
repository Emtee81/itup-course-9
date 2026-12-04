'use client'

import { useTodoStore, type Todo } from '@/stores/todoStore'
import styles from './Todo.module.css'

export default function TodoItem({ todo }: { todo: Todo }) {
  const toggleTodo = useTodoStore((state) => state.toggleTodo)
  const deleteTodo = useTodoStore((state) => state.deleteTodo)

  return (
    <li className={styles.item}>
      <label className={todo.completed ? styles.done : undefined}>
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={() => toggleTodo(todo.id)}
        />{' '}
        {todo.text}
      </label>
      <button className={styles.delete} onClick={() => deleteTodo(todo.id)}>
        Delete
      </button>
    </li>
  )
}
