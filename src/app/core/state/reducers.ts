import { createReducer, on } from "@ngrx/store";
import { State } from "../../interface/state.interface";
import { taskActions } from "./actions";

export const initialState: State = {
    tasks: [],
    loading: false,
    id: 0,
};

export const reducers = createReducer(
    initialState,
    on(taskActions.loadTasks, (state) => ({
        ...state,
        loading: true
    })),
    on(taskActions.loadTasksSuccess, (state, { tasks }) => ({
        ...state,
        tasks,
        loading: false
    })),
    on(taskActions.loadTasksFailure, (state) => ({
        ...state,
        loading: false
    })),
    on(taskActions.addTask, (state, { description }) => ({
        ...state,
        id: state.id + 1,
        tasks: [...state.tasks, { id: state.id + 1, description }]
    })),
    on(taskActions.deleteTask, (state, { id }) => ({
        ...state,
        tasks: state.tasks.filter(task => task.id !== id)
    })),
    on(taskActions.clearAll, () => initialState)
);