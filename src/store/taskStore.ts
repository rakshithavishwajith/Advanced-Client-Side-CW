import { create } from "zustand";
import type {Task} from "../types/task";
import {getTasks} from "../services/taskService";

const storageKey = "taskflowTasks";

interface TaskStore {
    tasks : Task[];
    isLoaded : boolean ;
    isLoading : boolean;
    error : string;
    storageError : string;

    loadTasks : ()=> Promise<void>;
    addTask : (task:Task) => void;
    updateTask : (task : Task) => void;
    deleteTask : (id : number ) => void;

}

function saveTasks(tasks : Task[]) : string {
    try {
        localStorage.setItem(
            storageKey,
            JSON.stringify(tasks)
        );
        return "";
    
    }catch {
        return "changes could not be saved in browser storage";
    }
}

export const useTaskStore = create<TaskStore>((set,get) => ({
    tasks : [],
    isLoaded : false,
    isLoading : false,
    error : "",
    storageError : "",

    loadTasks: async() => {
        if (get().isLoaded || get().isLoading) {
            return;
        }

        set({ isLoading : true, error : ""});

        try {
            const saved = localStorage.getItem(storageKey);

            let data : Task [] | undefined;

            if (saved !== null) {
                try {
                    const parsed = JSON.parse(saved);

                    if(Array.isArray(parsed)){
                        data = parsed ;
                    }
                } catch {
                    console.warn("Invalid saved task data");

                }
            }
            if (data === undefined) {
                data = await getTasks();
            }

            set ({
                tasks : data,
                isLoaded : true,
                isLoading : false,
                storageError: saveTasks(data)
            });
        }catch {
            set ({
            error : "unable to load tasks",
            isLoading : false
            
            });
        }    
    },

    addTask : (task) => {
        const updated =[...get().tasks,task];

        set({
            tasks : updated,
            storageError : saveTasks(updated)
        });
    },

    updateTask : (updatedTask) => {
        const updated = get().tasks.map((task) =>
            task.id === updatedTask.id ? updatedTask : task
        );

        set({
            tasks : updated,
            storageError : saveTasks(updated)
        });
    },

    deleteTask : (id) => {
        const updated = get().tasks.filter(
            (task) => task.id !== id
        );

        set({
            tasks : updated,
            storageError : saveTasks(updated)
        });
    }
}));