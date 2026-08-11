import React, { useState } from 'react'
import ToDoItem from './ToDoItem'
import './ToDoList.css'

function ToDoList({ todos, addTodo, deleteTodo, toggleComplete, editTodo }) {
  const [inputValue, setInputValue] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (inputValue.trim() !== '') {
      addTodo(inputValue)
      setInputValue('')
    }
  }

  return (
    <div className="todo-list">
      <form className="todo-form" onSubmit={handleSubmit}>
        <input
          type="text"
          className="todo-input"
          placeholder="Add a new task..."
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
        />
        <button type="submit" className="add-button">
          Add Task
        </button>
      </form>

      <div className="todos-container">
        {todos.map((todo) => (
          <ToDoItem
            key={todo.id}
            todo={todo}
            deleteTodo={deleteTodo}
            toggleComplete={toggleComplete}
            editTodo={editTodo}
          />
        ))}
      </div>

      {todos.length === 0 && (
        <p className="empty-message">No tasks yet. Add one above!</p>
      )}
    </div>
  )
}

export default ToDoList
