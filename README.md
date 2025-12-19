# Professional To-Do List Application

A modern, feature-rich to-do list application built with React, featuring drag-and-drop functionality, dark mode, task categorization, and persistent storage.

## Features

### Core Functionality
- ✅ Add new tasks with text input
- ✏️ Edit existing tasks inline
- ✓ Mark tasks as completed
- 🗑️ Delete tasks individually
- 🧹 Clear all completed tasks at once
- 📁 Categorize tasks (Work, Personal, Shopping, Health, Other)

### User Interface
- 🎨 Clean and modern design using CSS Modules
- 📱 Fully responsive for desktop and mobile
- 🎭 Dark/Light mode toggle
- 🎯 Icons for all actions (React Icons)
- ✨ Smooth animations for adding/removing tasks
- 🎪 Gradient backgrounds and modern styling

### Advanced Features
- 🔄 Drag and drop to reorder tasks (React Beautiful DnD)
- 📅 Task due dates with visual indicators
- ⚠️ Overdue task highlighting
- 🔍 Filter tasks by All/Active/Completed
- 💾 Persistent storage using localStorage
- 📊 Task counters for active and completed items

## Project Structure

```
todo-app/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── Header/
│   │   │   ├── Header.js
│   │   │   └── Header.module.css
│   │   ├── TaskInput/
│   │   │   ├── TaskInput.js
│   │   │   └── TaskInput.module.css
│   │   ├── TaskList/
│   │   │   ├── TaskList.js
│   │   │   └── TaskList.module.css
│   │   ├── TaskItem/
│   │   │   ├── TaskItem.js
│   │   │   └── TaskItem.module.css
│   │   └── Filter/
│   │       ├── Filter.js
│   │       └── Filter.module.css
│   ├── hooks/
│   │   ├── useLocalStorage.js
│   │   └── useTheme.js
│   ├── App.js
│   ├── App.module.css
│   ├── index.js
│   └── index.css
├── package.json
└── README.md
```

## Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm start
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

## Usage

### Adding Tasks
1. Type your task in the input field
2. Select a category from the dropdown
3. Optionally set a due date
4. Click the + button or press Enter

### Managing Tasks
- **Complete**: Click the checkbox to mark as done
- **Edit**: Click the edit icon, modify text, and save
- **Delete**: Click the trash icon to remove
- **Reorder**: Drag tasks by the handle icon to reorder

### Filtering
- **All**: View all tasks
- **Active**: View only incomplete tasks
- **Completed**: View only completed tasks

### Theme Toggle
Click the sun/moon icon in the header to switch between light and dark modes

## Technologies Used

- **React 18** - UI library
- **React Hooks** - State management (useState, useEffect)
- **React Icons** - Icon library
- **React Beautiful DnD** - Drag and drop functionality
- **CSS Modules** - Scoped styling
- **localStorage** - Data persistence

## Code Quality

- ✅ Well-commented code throughout
- ✅ Proper component structure and separation of concerns
- ✅ Custom hooks for reusable logic
- ✅ Responsive design with mobile-first approach
- ✅ Accessibility features (ARIA labels)
- ✅ Clean and maintainable code structure

## Browser Support

Works on all modern browsers:
- Chrome
- Firefox
- Safari
- Edge

## License

MIT License - feel free to use this project for learning or personal use.
