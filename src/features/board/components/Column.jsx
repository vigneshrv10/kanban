import TaskCard from "./TaskCard";
import { useDroppable } from "@dnd-kit/core";

function Column({ title, status, tasks }) {
    const filteredTasks = tasks.filter(
        (task) => task.status === status
    );

    const { setNodeRef } = useDroppable({
        id: status,
    });

    return (
        <div
            ref={setNodeRef}
            style={{
                flex: 1,
                background: "#f4f4f4",
                padding: "10px",
                borderRadius: "8px",
                minHeight: "300px",
            }}
        >
            <h3>{title}</h3>

            {filteredTasks.length === 0 && (
                <p>No tasks</p>
            )}

            {filteredTasks.map((task) => (
                <TaskCard key={task.id} task={task} />
            ))}
        </div>
    );
}

export default Column;
