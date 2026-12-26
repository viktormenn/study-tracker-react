export interface Task {
  id: string
  title: string
  completedAt?: string
}
export interface Day {
  id: string;
  date: string;
  topic?: string;
  tasks?: Task[]
}
