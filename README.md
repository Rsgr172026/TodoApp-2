# To-Do List Application

A simple and elegant To-Do List application built with React and Vite. This application allows users to add, delete, mark tasks as completed, and edit existing tasks.
GIT HUB LINK = https://github.com/Rsgr172026/TodoApp-2.git
## Features

- ✅ Add new tasks
- ✅ Mark tasks as completed
- ✅ Delete tasks
- ✅ Edit existing tasks
- ✅ Beautiful gradient UI
- ✅ Responsive design
- ✅ Smooth animations and transitions

## Technologies Used

- **React 18** - UI library
- **Vite** - Build tool and dev server
- **CSS3** - Styling with gradients and animations

## Project Structure

```
todo-app/
├── public/
├── src/
│   ├── components/
│   │   ├── Header.jsx
│   │   ├── Header.css
│   │   ├── ToDoList.jsx
│   │   ├── ToDoList.css
│   │   ├── ToDoItem.jsx
│   │   └── ToDoItem.css
│   ├── App.jsx
│   ├── App.css
│   ├── main.jsx
│   └── index.css
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

## Installation

1. Clone the repository:
```bash
git clone <your-repository-url>
cd todo-app
```

2. Install dependencies:
```bash
npm install
```

## Running the Application

Start the development server:
```bash
npm run dev
```

The application will open in your browser at `http://localhost:5173`

## Building for Production

Create an optimized production build:
```bash
npm run build
```

Preview the production build:
```bash
npm run preview
```

## Components

### App
Main component that manages the state of to-do items and passes data/functions to child components.

### Header
Displays the application title and subtitle.

### ToDoList
Handles the form for adding new tasks and renders the list of to-do items using the map function.

### ToDoItem
Individual to-do item component with checkbox, edit, and delete functionality.

## State Management

The application uses React's `useState` hook to manage:
- List of to-do items (in App component)
- Input value for adding new tasks (in ToDoList component)
- Edit mode state (in ToDoItem component)

## Event Handling

- **Add Task**: Form submission with input validation
- **Delete Task**: Filter array to remove item by ID
- **Toggle Complete**: Map through array and flip completed status
- **Edit Task**: Update item text in the array

## Styling

The application features:
- Purple gradient background
- Card-based layout with shadows
- Hover effects on buttons and items
- Smooth transitions
- Responsive design
