import { create } from "zustand";

const tokenKey = "taskflowToken";

interface AuthStore {
    token : string | null ;

    login : ( 
        username : string,
        password: string

    ) => boolean ;

    logout : () => void;
}

function readToken () : string | null {
    try {
        return sessionStorage.getItem(tokenKey);
    } catch {
        return null;
    }
}

export const useAuthStore = create<AuthStore>((set) => ({
    token : readToken(),

    login: (username, password) => {
        if (
            username === "student" &&
            password === "student123"
        ) {
            const token = `demo-token-${Date.now()}`;

            try {
                sessionStorage.setItem(tokenKey, token);
                set({ token : token});
                return true;
            } catch {
                return false;
            }
        }
        return false;
    },

    logout : () => {
        try {
            sessionStorage.removeItem(tokenKey);
        
        } finally {
            set({ token : null });
        }
    }
}));