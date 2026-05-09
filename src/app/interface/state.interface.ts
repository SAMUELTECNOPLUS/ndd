export interface Task {
  id: number;
  description: string;
}


export interface State {
  tasks: Task[];
  loading: boolean;
  id: number;
}