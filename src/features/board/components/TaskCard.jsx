import { useState } from "react";
import { useBoard } from "../BoardContext";
import { useDraggable } from "@dnd-kit/core";
import EditForm from "./EditForm";

function TaskCard({ task }) {
    const { dispatch } = useBoard();
    const [editing, setEditing] = useState(false);

    const { attributes, listeners, setNodeRef, transform } =
        useDraggable({
            id: task.id,
        });

    const priorityColor = {
        Low: "green",
        Medium: "orange",
        High: "red",
    };

    const style = {
        background: "white",
        padding: "10px",
        marginBottom: "10px",
        borderRadius: "6px",
        boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
        cursor: "grab",
        transform: transform
            ? `translate(${transform.x}px, ${transform.y}px)`
            : undefined,
    };

    const handleDelete = () => {
        dispatch({
            type: "DELETE_TASK",
            payload: task,
        });
    };

    return (
        <div
            ref={setNodeRef}
            {...listeners}
            {...attributes}
            style={style}
        >
            <h4>{task.title}</h4>
            <p>{task.description}</p>
            <small style={{ color: priorityColor[task.priority], fontWeight: "bold" }}>Priority: {task.priority}</small>
            <br />
            <small>
                Due: {task.dueDate || "Not set"}
            </small>

            <div style={{ marginTop: "10px" }}>
                <button onClick={() => setEditing(true)} style={{ marginRight: "5px" }} onPointerDown={(e) => e.stopPropagation()}>
                    Edit
                </button>
                <button onClick={handleDelete} onPointerDown={(e) => e.stopPropagation()}>
                    Delete
                </button>
            </div>

            {editing && (
                <div onPointerDown={(e) => e.stopPropagation()}>
                    <EditForm task={task} onClose={() => setEditing(false)} />
                </div>
            )}
        </div>
    );
}

export default TaskCard;
