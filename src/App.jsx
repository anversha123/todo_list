import { useState, useEffect } from "react";
import TodoForm from "./components/TodoForm";
import TodoItem from "./components/TodoItem";
import Chatbot from "./components/Chatbot";

export default function App() {
    // Load from local storage initially if available (optional enhancement for UX)
    const [todos, setTodos] = useState(() => {
        const saved = localStorage.getItem("todos");
        return saved ? JSON.parse(saved) : [];
    });

    // Save to local storage whenever todos change
    useEffect(() => {
        localStorage.setItem("todos", JSON.stringify(todos));
    }, [todos]);

    const addTodo = (text) => {
        setTodos([{ id: Date.now(), text, completed: false }, ...todos]);
    };

    const toggleTodo = (id) => {
        setTodos(
            todos.map((todo) =>
                todo.id === id ? { ...todo, completed: !todo.completed } : todo
            )
        );
    };

    const deleteTodo = (id) => {
        setTodos(todos.filter((todo) => todo.id !== id));
    };

    const updateTodo = (id, newText) => {
        setTodos(
            todos.map((todo) => (todo.id === id ? { ...todo, text: newText } : todo))
        );
    };

    return (
        <div className="min-h-screen flex items-start justify-center p-8 text-white">
            <div className="w-full max-w-lg backdrop-blur-xl bg-white/10 border border-white/20 p-8 rounded-3xl shadow-2xl">
                <h1 className="text-4xl font-extrabold text-center mb-8 text-transparent bg-clip-text bg-gradient-to-r from-blue-300 to-purple-400 drop-shadow-sm">
                    Task Master
                </h1>

                <TodoForm addTodo={addTodo} />

                <div className="mt-8 space-y-4">
                    {todos.length === 0 && (
                        <p className="text-center text-white/40 italic">
                            No tasks yet. Add one above!
                        </p>
                    )}
                    {todos.map((todo) => (
                        <TodoItem
                            key={todo.id}
                            todo={todo}
                            toggleTodo={toggleTodo}
                            deleteTodo={deleteTodo}
                            updateTodo={updateTodo}
                        />
                    ))}
                </div>
            </div>
            <Chatbot todos={todos} />
        </div>
    );
}