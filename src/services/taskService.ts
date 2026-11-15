import type { Task } from "../types/task";

export async function getTasks() :
Promise <Task [] > {
    const response = await fetch (
        `${import.meta.env.BASE_URL}data/tasks.json`
    );

    if (!response.ok) {
        throw new Error ("Failed to load tasks") ;
    }

    const tasks : Task[] = await response.json () ;
    return tasks;
    
}
