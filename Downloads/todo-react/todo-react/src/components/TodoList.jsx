import TodoItem from './TodoItem'   

const TodoList = ({ tasks, onDeleteAllTaskButtonClick, onTaskCompleteChange, onDeleteTaskButtonClick, filteredTasks, firstIncompleteTaskId, firstIncompleteTaskRef, ref }) => {
  
  const hasTasks = tasks.length > 0 
  const isEmpty = filteredTasks?.length === 0

  if (!hasTasks) {
    return <div className="todo__empty-message">There are no tasks yet</div>
  }

  if (hasTasks && isEmpty) {
    return <div className="todo__empty-message">No tasks found</div>
  } 
  
  return (
    <ul className='todo__list'>

      {(filteredTasks || tasks).map((task) => (

      <TodoItem 

      className='todo__item'
      key={task.id} 
      {...task}
      
      onDeleteAllTaskButtonClick={onDeleteAllTaskButtonClick}
      onDeleteTaskButtonClick={onDeleteTaskButtonClick}
      onTaskCompleteChange={onTaskCompleteChange} 
      ref={task.id === firstIncompleteTaskId ? firstIncompleteTaskRef : null}/>
      ))}

    </ul>
  )
}

export default TodoList