import { useState } from "react";
import type { FormEvent } from "react";
import {Navigate, useNavigate} from "react-router-dom";
import { useAuthStore } from "../store/authStore";
import Button from "../components/Button";

function LoginPage () {
    const [username, setUsername] = useState("");
    const [password , setPassword] = useState("");
    const [error, setError] = useState("");

    const login = useAuthStore((state) => state.login);
    const token = useAuthStore((state) => state.token);

    const navigate = useNavigate ();

    function handleSubmit(event : FormEvent <HTMLFormElement>) {
        event.preventDefault();

        if(! username.trim() || !password) {
            setError("Plese enter username and password");
            return;
        }

        const success = login(username.trim(), password);

        if(success) {
            navigate("/", {replace : true});
        } else {
            setError("Login failed. Enter correct credentials");
        }
    }

    if(token) {
        return <Navigate to = "/" replace />;
    }

    return (
        <main className="login-page">
            <form className="task-form" onSubmit={handleSubmit}>
                <h1> Taskflow Login</h1>

                <div>
                    <label htmlFor="username">Username</label>

                    <input id="username" value={username} 
                    onChange={(event) => setUsername(event.target.value)}
                    />
                </div>

                <div>
                    <label htmlFor="password">Password</label>

                    <input id="password" type="password" value={password}
                    onChange={(event) => setPassword(event.target.value)}
                    />
                </div>

                {error && <p role="alert">{error}</p>}

                <button type="submit">Sign in</button>

                <p> Demo username : student</p>
                <p> Demo password : student123</p>
            </form>
        </main>
    );
}
export default LoginPage;