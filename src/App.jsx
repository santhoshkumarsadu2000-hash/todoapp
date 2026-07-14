// ===== App.jsx =====
import { useState } from 'react';
import { Trash2, Check } from 'lucide-react';
import './index.css';

export default function App() {
  // State: stores data that can change
  const [todos, setTodos] = useState([]);
  const [inputValue, setInputValue] = useState('');

  // Event handler: adds a new todo
  const handleAddTodo = () => {
    if (inputValue.trim() === '') return;
    
    const newTodo = {
      id: Date.now(),
      text: inputValue,
      completed: false
    };
    
    setTodos([...todos, newTodo]);
    setInputValue('');
  };

  // Event handler: toggles todo completion
  const handleToggleTodo = (id) => {
    setTodos(todos.map(todo =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ));
  };

  // Event handler: deletes a todo
  const handleDeleteTodo = (id) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  // Event handler: handles Enter key press
  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleAddTodo();
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-8 px-4">
      <div className="max-w-2xl mx-auto">
        <div className="bg-white rounded-lg shadow-lg p-6">
          {/* Header */}
          <h1 className="text-3xl font-bold text-gray-800 mb-2">My Todo List</h1>
          <p className="text-gray-600 mb-6">Keep track of your tasks</p>

          {/* Input Section */}
          <div className="flex gap-2 mb-6">
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Add a new task..."
              className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <button
              onClick={handleAddTodo}
              className="px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors font-medium"
            >
              Add
            </button>
          </div>

          {/* Stats Section */}
          <div className="flex gap-4 mb-6 text-sm">
            <div className="bg-blue-50 px-4 py-2 rounded-lg">
              <span className="text-gray-600">Total: </span>
              <span className="font-bold text-blue-600">{todos.length}</span>
            </div>
            <div className="bg-green-50 px-4 py-2 rounded-lg">
              <span className="text-gray-600">Completed: </span>
              <span className="font-bold text-green-600">
                {todos.filter(todo => todo.completed).length}
              </span>
            </div>
            <div className="bg-orange-50 px-4 py-2 rounded-lg">
              <span className="text-gray-600">Pending: </span>
              <span className="font-bold text-orange-600">
                {todos.filter(todo => !todo.completed).length}
              </span>
            </div>
          </div>

          {/* Todo List */}
          <div className="space-y-2">
            {/* Conditional Rendering: show message if no todos */}
            {todos.length === 0 ? (
              <p className="text-center text-gray-400 py-8">
                No tasks yet. Add one above to get started!
              </p>
            ) : (
              /* List Rendering: map through todos array */
              todos.map(todo => (
                <TodoItem
                  key={todo.id}
                  todo={todo}
                  onToggle={handleToggleTodo}
                  onDelete={handleDeleteTodo}
                />
              ))
            )}
          </div>
        </div>
             </div>
    </div>
  );
}

// Child Component: receives props from parent
function TodoItem({ todo, onToggle, onDelete }) {
  return (
    <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
      <button
        onClick={() => onToggle(todo.id)}
        className={`w-6 h-6 rounded border-2 flex items-center justify-center transition-colors ${
          todo.completed
            ? 'bg-green-500 border-green-500'
            : 'border-gray-300 hover:border-green-500'
        }`}
      >
        {todo.completed && <Check className="w-4 h-4 text-white" />}
      </button>

      <span
        className={`flex-1 ${
          todo.completed
            ? 'line-through text-gray-400'
            : 'text-gray-800'
        }`}
      >
        {todo.text}
      </span>

      <button
        onClick={() => onDelete(todo.id)}
        className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
      >
        <Trash2 className="w-4 h-4" />
      </button>
    </div>
  );
}