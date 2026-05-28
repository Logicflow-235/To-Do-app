# ✅ Redux Todo App

A clean and functional Todo application built with React and Redux Toolkit.  

---

## 🚀 Live Demo

👉 **[https://to-do-app-coral-seven.vercel.app/](https://to-do-app-coral-seven.vercel.app/)**

---

## 🛠️ Built With

- **React** — UI library
- **Redux Toolkit** — state management
- **React-Redux** — connecting Redux to React
- **Vite** — build tool
- **CSS** — styling

---



## ✨ Features

- ✅ Add new tasks
- ✅ Delete tasks
- ✅ Mark tasks as complete/incomplete
- ✅ Separate completed and incomplete task lists
- ✅ Clean and responsive UI

---

## 📁 Project Structure

```
src/
├── app/
│   └── store.js           # Redux store
├── features/
│   └── ToDo/
│       └── ToDoSlice.js   # Todo slice — all reducers
├── components/
│   ├── AddTask.jsx        # Input + add button
│   └── AddList.jsx        # Task list + complete + delete
└── App.jsx                # Root component
```

---

## ⚙️ Redux Flow

```
User types task → local useState stores text
    │
    ▼
User clicks ADD → dispatch(addTask(text))
    │
    ▼
New task added to tasks[] in store
    │
    ▼
User checks checkbox → dispatch(toggleTask(id))
    │
    ▼
Task moves to completed list ✅
    │
    ▼
User clicks X → dispatch(deleteTask(id))
    │
    ▼
Task filtered out of tasks[] ✅
```

---

## 🚀 Getting Started

```bash
# Clone the repository
git clone https://github.com/Logicflow-235/todo-app.git

# Install dependencies
npm install

# Start the development server
npm run dev
```

---

## 🗂️ Redux State Shape

```js
{
  ToDo: {
    tasks: [
      {
        id: 1234567890,     // Date.now() unique id
        text: "Buy milk",   // task text
        completed: false,   // is it done?
      }
    ]
  }
}
```

---

## 🔄 Actions

| Action | Description |
|---|---|
| `addTask` | Adds new task with unique id to tasks array |
| `deleteTask` | Filters out task by id |
| `toggleTask` | Flips completed from false → true or true → false |

---

## 👨🏽‍💻 Author

Built by **Logicflow-235** independently as part of a Redux learning journey.

- GitHub: [@Logicflow-235](https://github.com/Logicflow-235)

---

## 📝 License

This project is open source and available under the [MIT License](LICENSE).
