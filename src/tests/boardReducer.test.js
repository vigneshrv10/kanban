import { boardReducer, initialState } from "../features/board/boardReducer";
import { expect, test } from "vitest";

test("adds a task", () => {
    const action = {
        type: "ADD_TASK",
        payload: {
            id: "1",
            title: "Test",
            status: "todo",
        },
    };

    const newState = boardReducer(initialState, action);

    expect(newState.tasks.length).toBe(1);
    expect(newState.tasks[0].title).toBe("Test");
});

test("moves a task", () => {
    const startState = {
        tasks: [
            { id: "1", title: "Test", status: "todo" },
        ],
        activityLog: [],
    };

    const action = {
        type: "MOVE_TASK",
        payload: { id: "1", status: "done" },
    };

    const newState = boardReducer(startState, action);

    expect(newState.tasks[0].status).toBe("done");
});
