import { useState, useEffect } from 'react'
import AddTaskForm from './AddTaskForm.jsx'
import SearchTaskForm from './SearchTaskForm.jsx'
import TodoInfo from './TodoInfo.jsx'
import TodoList from './TodoList.jsx'

const Todo = () => {

  const [tasks, setTasks] = useState([
    {id: 'task-1', title: 'learn react', isDone: true},
    {id: 'task-2', title: 'learn Js', isDone: true},
  ])

  const [newTaskTitle, setNewTaskTitle] = useState('')

  const deleteAllTasks = () => {
    const isConfirmed = setTasks([])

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
          return { ...taskId, isDone }
        }
        return task
      })
    )
  }

  const filterTasks = (query) => {
    console.log(`Поиск: ${query}`)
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
    }
  }
    return (
    <div className="todo">

      <h1 className="todo__title">To Do List</h1>

      <AddTaskForm 
      addTask={addTask}
      newTaskTitle={newTaskTitle}
      setNewTaskTitle={setNewTaskTitle}
      />

      <SearchTaskForm onSearchInput={filterTasks}/>

      <TodoInfo 
      total={tasks.length} 
      done={tasks.filter(({isDone}) => isDone).length}/>

      <TodoList 
      tasks={tasks} 
      onDeleteTaskButtonClick={deleteAllTasks}
      onTaskCompleteChange={toggleTaskComplete}
      />
    </div>
    )
}

export default Todo