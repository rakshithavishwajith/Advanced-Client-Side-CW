export type TaskPriority= "Low"| "Medium" | "High";
export type TaskStatus = "Pending" | "In progress" | "Completed";

export interface Task {
    id : number;
    title : string;
    description: string;
    priority : TaskPriority;
    status : TaskStatus;
    dueDate : string;
    createdDate: string;
}