import { useState, useEffect, useRef, use } from 'react'
import AddTaskForm from './AddTaskForm.jsx'
import SearchTaskForm from './SearchTaskForm.jsx'
import TodoInfo from './TodoInfo.jsx'
import TodoList from './TodoList.jsx'
import Button from './Button.jsx'
const Todo = () => {

  const [tasks, setTasks] = useState(() => { // 
    const savedTasks = localStorage.getItem('tasks')

    if (savedTasks) {
      return JSON.parse(savedTasks)
    }

  })

  const [newTaskTitle, setNewTaskTitle] = useState('') // Новое состояние для хранения значения поля ввода новой задачи
 

  const [searchQuery, setSearchQuery] = useState('') // Фильтр для поиска задач

  const deleteAllTasks = () => {
    const isConfirmed = confirm('Are you sure you want to delete all tasks?')

    if (isConfirmed) {
      setTasks([])
    }
  }

  const deleteTasks = (taskId) => {
    setTasks(tasks.filter((task) => task.id !== taskId))
  }

  const toggleTaskComplete = (taskId, isDone) => {
    setTasks(
      tasks.map(task => {
        if (task.id === taskId) {
          return { ...task, isDone }
        }
        return task
      })
    )
  }
  const addTask = () => {

      if (newTaskTitle.trim().length > 0) {
      const newTask = {
      id: crypto?.randomUUID() ?? Date.now().toString(),
      title: newTaskTitle,
      isDone: false,
    }

    setTasks([...tasks, newTask])
    setNewTaskTitle('')
    setSearchQuery('')
    newTaskInputRef.current.focus()
    }
  }

  useEffect(() => {
    localStorage.setItem('tasks', JSON.stringify(tasks))
  }, [tasks])

  const newTaskInputRef = useRef(null)

  useEffect(() => {
    newTaskInputRef.current?.focus()
  }, [])

  const clearSearchQuery = searchQuery.trim().toLowerCase()
  
  const filteredTasks = clearSearchQuery.length > 0 
  ? tasks.filter(({ title }) => title.toLowerCase().includes(clearSearchQuery))?.id
  : null

  const firstIncompleteTaskRef = useRef(null)
  const firstIncompleteTaskId= tasks.find(({ isDone }) => !isDone)

    return (
    <div className="todo">

      <h1 className="todo__title">To Do List</h1>

      <AddTaskForm 
      addTask={addTask}
      newTaskTitle={newTaskTitle}
      setNewTaskTitle={setNewTaskTitle}
      ref={newTaskInputRef}
      />

      <SearchTaskForm 
      searchQuery={searchQuery}
      setSearchQuery={setSearchQuery}
      />

      <TodoInfo 
      total={tasks.length} 
      done={tasks.filter(({isDone}) => isDone).length}/>

      <TodoList 
      tasks={tasks}
      filteredTasks={filteredTasks} 
      onDeleteTaskButtonClick={deleteTasks}
      onDeleteAllTaskButtonClick={deleteAllTasks}
      onTaskCompleteChange={toggleTaskComplete}
      firstIncompleteTaskId={firstIncompleteTaskId}
      firstIncompleteTaskRef={firstIncompleteTaskRef}
      />

      <Button onClick={() => firstIncompleteTaskRef.current?.scrollIntoView({ behavior: 'smooth' })}>
        Show first incomplete task
      </Button>
    </div>
    )
}

export default Todo