import { createActionGroup, props, emptyProps } from "@ngrx/store";

export const taskActions = createActionGroup({
    source: 'Taks Page',
    events: {
        'Load Tasks': emptyProps(),
        'Add Task': props<{ task: string }>(),
        'Delete Task': props<{ id: number }>(),
        'Clear All': emptyProps(),
    }
});