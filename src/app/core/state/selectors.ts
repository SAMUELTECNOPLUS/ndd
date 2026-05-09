import { createFeatureSelector, createSelector } from "@ngrx/store";
import { State } from "../../interface/state.interface";

export const selectTasksState = createFeatureSelector<State>('tasks');

export const selectTasks = createSelector(
    selectTasksState,
    (state) => state.tasks
);

// Selector extra útil
export const selectLoading = createSelector(
    selectTasksState,
    (state) => state.loading
);