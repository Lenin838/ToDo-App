import { useEffect, useRef, useState } from "react";
function TodoList() {
    const isFirstRender = useRef(true);
    const [task, setTask] = useState("");
    const [tasks, setTasks] = useState([]);

    const [editingId, setEditingId] = useState(null);
    const [editText, setEditText] = useState("");
    const [count, setCount] = useState(0);

    useEffect(() => {
        const storedTasks = JSON.parse(localStorage.getItem("tasks"));
        if (storedTasks) {
            setTasks(storedTasks);
        }
    }, []);

    useEffect(() => {
        if (isFirstRender.current) {
            isFirstRender.current = false;
            return;
        }
        localStorage.setItem("tasks", JSON.stringify(tasks));
        setCount(c => c + 1);
    }, [tasks]);

    const ToggleComplete = (id) => {
        setTasks(tasks.map((task)=>task.id === id ? {...task, completed: !task.completed} : task))
    }

    const addTask = () => {
        if (task.trim() === "") {
            alert("Task cannot be empty");
            return;
        }

        if(tasks.some((t)=>t.text === task)){
            alert("This is already in the tasks");
            return;
        }

        setTasks([...tasks, { id: Date.now(), text: task, completed: false }]);
        setTask("");
    };

    const deleteTask = (id) => {
        setTasks(tasks.filter(task => task.id !== id));
    };

    const startEdit = (task) => {
        setEditingId(task.id);
        setEditText(task.text);
    };

    const saveEdit = (id) => {
        if (editText.trim() === "") {
            alert("Edited task cannot be empty");
            return;
        }

        setTasks(
            tasks.map(task =>
                task.id === id ? { ...task, text: editText } : task
            )
        );
        setEditingId(null);
        setEditText("");
    };

    const cancelEdit = () => {
        setEditingId(null);
        setEditText("");
    };

    return (
        <div className="todo-container">
            <h1>TODO LIST</h1>
            <h1>{count}</h1>
            <div className="add-section">
                <input
                    type="text"
                    placeholder="add item..."
                    value={task}
                    onChange={(e) => setTask(e.target.value)}
                />
                <button onClick={addTask}>ADD</button>
            </div>

            {tasks.map((t) => (
                <div key={t.id} className="task-item">
                    {editingId === t.id ? (
                        <>
                            <input
                                value={editText}
                                onChange={(e) => setEditText(e.target.value)}
                            />
                            <div className="actions">
                                <button className="save" onClick={() => saveEdit(t.id)}>
                                    Save
                                </button>
                                <button className="cancel" onClick={cancelEdit}>
                                    Cancel
                                </button>
                            </div>
                        </>
                    ) : (
                        <>
                            <span
                                style={{
                                    textDecoration: t.completed ? "line-through" : "none",
                                    opacity: t.completed ? 0.6 : 1
                                }}
                            >
                                {t.text}
                            </span>
                            <div className="actions">
                                <button
                                    className="complete"
                                    onClick={() => ToggleComplete(t.id)}
                                >
                                    {t.completed ? "Undo" : "Complete"}
                                </button>
                                <button className="edit" onClick={() => startEdit(t)}>
                                    Edit
                                </button>
                                <button className="delete" onClick={() => deleteTask(t.id)}>
                                    Delete
                                </button>
                            </div>
                        </>
                    )}
                </div>
            ))}
        </div>
    );
}

export default TodoList;