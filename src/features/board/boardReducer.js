export const initialState = {
    tasks: [],
    activityLog: [],
};

export function boardReducer(state, action) {
    switch (action.type) {
        case "ADD_TASK":
            return {
                ...state,
                tasks: [...state.tasks, action.payload],
                activityLog: [
                    `Task "${action.payload.title}" created`,
                    ...state.activityLog,
                ],
            };

        case "EDIT_TASK":
            return {
                ...state,
                tasks: state.tasks.map((task) =>
                    task.id === action.payload.id ? action.payload : task
                ),
                activityLog: [
                    `Task "${action.payload.title}" edited`,
                    ...state.activityLog,
                ],
            };

        case "DELETE_TASK":
            return {
                ...state,
                tasks: state.tasks.filter(
                    (task) => task.id !== action.payload.id
                ),
                activityLog: [
                    `Task "${action.payload.title}" deleted`,
                    ...state.activityLog,
                ],
            };

        case "MOVE_TASK":
            return {
                ...state,
                tasks: state.tasks.map((task) =>
                    task.id === action.payload.id
                        ? { ...task, status: action.payload.status }
                        : task
                ),
                activityLog: [
                    `Task moved to ${action.payload.status}`,
                    ...state.activityLog,
                ],
            };

        case "RESET_BOARD":
            return initialState;

        default:
            return state;
    }
}
