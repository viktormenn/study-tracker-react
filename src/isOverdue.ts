import type { Task } from './types.ts'

export function isOverdue(task: Task, date: string, today: string): boolean{
  return today > date && !task.completedAt        
}
