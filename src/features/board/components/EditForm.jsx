import { useState } from "react";
import { useBoard } from "../BoardContext";

function EditForm({ task, onClose }) {
    const { dispatch } = useBoard();

    const [title, setTitle] = useState(task.title);
    const [description, setDescription] = useState(task.description);
    const [priority, setPriority] = useState(task.priority);
    const [dueDate, setDueDate] = useState(task.dueDate);

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!title.trim()) return;

        dispatch({
            type: "EDIT_TASK",
            payload: {
                ...task,
                title,
                description,
                priority,
                dueDate,
            },
        });

        onClose();
    };

    return (
        <form onSubmit={handleSubmit} style={{ marginTop: "10px" }}>
            <input
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                style={{ width: "100%", marginBottom: "5px" }}
            />
            <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                style={{ width: "100%", marginBottom: "5px" }}
            />
            <select
                value={priority}
                onChange={(e) => setPriority(e.target.value)}
                style={{ width: "100%", marginBottom: "5px" }}
            >
                <option>Low</option>
                <option>Medium</option>
                <option>High</option>
            </select>
            <input
                type="date"
                value={dueDate}
                onChange={(e) => setDueDate(e.target.value)}
                style={{ width: "100%", marginBottom: "5px" }}
            />

            <button type="submit" style={{ marginRight: "5px" }}>
                Save
            </button>
            <button type="button" onClick={onClose}>
                Cancel
            </button>
        </form>
    );
}

export default EditForm;
