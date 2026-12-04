import AddTodo from '@/components/AddTodo'
import TodoCounter from '@/components/TodoCounter'
import TodoFilter from '@/components/TodoFilter'
import TodoList from '@/components/TodoList'
import styles from './page.module.css'

export default function Home() {
  return (
    <main className={styles.main}>
      <h1>Todos</h1>
      <AddTodo />
      <TodoFilter />
      <TodoList />
      <TodoCounter />
    </main>
  )
}
