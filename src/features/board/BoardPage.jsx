import { useState } from "react";
import { useBoard } from "./BoardContext";
import Column from "./components/Column";
import TaskForm from "./components/TaskForm";
import ActivityLog from "./components/ActivityLog";
import { useAuth } from "../auth/AuthContext";
import { DndContext } from "@dnd-kit/core";

function BoardPage() {
    const { state, dispatch } = useBoard();
    const { logout, user } = useAuth();
    const [showForm, setShowForm] = useState(false);
    const [search, setSearch] = useState("");
    const [priorityFilter, setPriorityFilter] = useState("");

    const processedTasks = state.tasks
        .filter((task) =>
            task.title.toLowerCase().includes(search.toLowerCase())
        )
        .filter((task) =>
            priorityFilter ? task.priority === priorityFilter : true
        )
        .sort((a, b) => {
            if (!a.dueDate) return 1;
            if (!b.dueDate) return -1;
            return new Date(a.dueDate) - new Date(b.dueDate);
        });

    const handleDragEnd = (event) => {
        const { active, over } = event;

        if (!over) return;

        dispatch({
            type: "MOVE_TASK",
            payload: {
                id: active.id,
                status: over.id,
            },
        });
    };

    return (
        <div style={{ padding: "20px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <h1>Task Board</h1>
                <div>
                    <span style={{ marginRight: "10px" }}>{user?.email}</span>
                    <button onClick={logout}>Logout</button>
                </div>
            </div>

            <div style={{ marginTop: "20px", display: "flex", gap: "10px", alignItems: "center" }}>
                <button onClick={() => setShowForm(true)}>
                    + Add Task
                </button>
                <button
                    style={{ marginLeft: "10px", backgroundColor: "#dc3545", color: "white", border: "none", padding: "5px 10px", borderRadius: "4px", cursor: "pointer" }}
                    onClick={() => {
                        if (window.confirm("Are you sure you want to reset the board?")) {
                            dispatch({ type: "RESET_BOARD" });
                        }
                    }}
                >
                    Reset Board
                </button>
                <input
                    placeholder="Search by title..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    style={{ padding: "5px" }}
                />

                <select
                    value={priorityFilter}
                    onChange={(e) =>
                        setPriorityFilter(e.target.value)
                    }
                    style={{ padding: "5px" }}
                >
                    <option value="">All Priorities</option>
                    <option value="Low">Low</option>
                    <option value="Medium">Medium</option>
                    <option value="High">High</option>
                </select>
            </div>

            {showForm && (
                <TaskForm onClose={() => setShowForm(false)} />
            )}

            <DndContext onDragEnd={handleDragEnd}>
                <div
                    style={{
                        display: "flex",
                        gap: "20px",
                        marginTop: "20px",
                    }}
                >
                    <Column title="Todo" status="todo" tasks={processedTasks} />
                    <Column title="Doing" status="doing" tasks={processedTasks} />
                    <Column title="Done" status="done" tasks={processedTasks} />
                </div>
            </DndContext>

            <ActivityLog />
        </div>
    );
}

export default BoardPage;
