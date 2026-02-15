import { useBoard } from "../BoardContext";

function ActivityLog() {
    const { state } = useBoard();

    return (
        <div style={{ marginTop: "30px" }}>
            <h3>Activity Log</h3>

            {state.activityLog.length === 0 && (
                <p>No activity yet</p>
            )}

            {state.activityLog.slice(0, 20).map((log, index) => (
                <div key={index} style={{ padding: "5px 0", borderBottom: "1px solid #eee" }}>
                    {log}
                </div>
            ))}
        </div>
    );
}

export default ActivityLog;
