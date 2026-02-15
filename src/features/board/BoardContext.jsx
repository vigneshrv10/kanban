import { createContext, useContext, useReducer, useEffect } from "react";
import { boardReducer, initialState } from "./boardReducer";

const BoardContext = createContext();

export function BoardProvider({ children }) {
    const [state, dispatch] = useReducer(
        boardReducer,
        initialState,
        (init) => {
            try {
                const saved = localStorage.getItem("board");
                return saved ? JSON.parse(saved) : init;
            } catch {
                return init;
            }
        }
    );

    useEffect(() => {
        localStorage.setItem("board", JSON.stringify(state));
    }, [state]);

    return (
        <BoardContext.Provider value={{ state, dispatch }}>
            {children}
        </BoardContext.Provider>
    );
}

export function useBoard() {
    return useContext(BoardContext);
}
