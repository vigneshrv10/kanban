import { useState } from "react";
import { useBoard } from "../BoardContext";

function TaskForm({ onClose }) {
    const { dispatch } = useBoard();

    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [priority, setPriority] = useState("Low");
    const [dueDate, setDueDate] = useState("");
    const [error, setError] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!title.trim()) {
            setError("Title is required");
            return;
        }

        dispatch({
            type: "ADD_TASK",
            payload: {
                id: Date.now().toString(),
                title,
                description,
                priority,
                dueDate,
                tags: [],
                createdAt: new Date().toISOString(),
                status: "todo",
            },
        });

        onClose();
    };

    return (
        <div style={{ marginTop: "20px" }}>
            <h3>Create Task</h3>

            <form onSubmit={handleSubmit}>
                <input
                    placeholder="Title *"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                />
                <br />

                <textarea
                    placeholder="Description"
                    value={description}
                    onChange={(e) =>
                        setDescription(e.target.value)
                    }
                />
                <br />

                <select
                    value={priority}
                    onChange={(e) =>
                        setPriority(e.target.value)
                    }
                >
                    <option>Low</option>
                    <option>Medium</option>
                    <option>High</option>
                </select>
                <br />

                <input
                    type="date"
                    value={dueDate}
                    onChange={(e) =>
                        setDueDate(e.target.value)
                    }
                />
                <br />

                {error && (
                    <p style={{ color: "red" }}>{error}</p>
                )}

                <button type="submit">Create</button>
                <button
                    type="button"
                    onClick={onClose}
                >
                    Cancel
                </button>
            </form>
        </div>
    );
}

export default TaskForm;
