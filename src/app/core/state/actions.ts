import { createActionGroup, props, emptyProps } from "@ngrx/store";
import { Task } from "../../interface/state.interface";
export const taskActions = createActionGroup({
    source: 'Tasks Page',
    events: {
        'Load Tasks': emptyProps(),
        'Load Tasks Success': props<{ tasks: Task[] }>(),
        'Load Tasks Failure': props<{ error: string }>(),
        'Add Task': props<{ description: string }>(),
        'Delete Task': props<{ id: number }>(),
        'Clear All': emptyProps(),
    }
});