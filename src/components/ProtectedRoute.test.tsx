import { describe,it,expect,beforeEach } from "vitest";
import {render, screen} from "@testing-library/react";
import { MemoryRouter, Routes, Route } from "react-router-dom";
import ProtectedRoute from "./ProtectedRoute";
import { useAuthStore } from "../store/authStore";

describe ("ProtectedRoute", () => {
    beforeEach (() => {
        sessionStorage.clear();
        useAuthStore.setState({token : null });
    });

    it ("redirects unathenticated users", () => {
        render (
            <MemoryRouter initialEntries={["/"]}>
                <Routes>
                    <Route
                    path = "/login" element = {<h1> Login Page</h1>}
                    /> 

                    <Route element = {<ProtectedRoute />}>
                        <Route
                            index element = {<h1> Dashboard</h1>}
                        />    
                    
                    </Route>

                </Routes>
            </MemoryRouter>
        );

        expect (
            screen.getByText ("Login Page")).toBeInTheDocument();

    });

    it("allows authenticated users", () => {
        useAuthStore.setState({
            token : "test-demo-token"
        });

        render (
            <MemoryRouter initialEntries={["/"]}>
                <Routes>
                    <Route
                    path="/login" element = {<h1>Login Page</h1>}
                    />

                    <Route element = {<ProtectedRoute />}>
                        <Route index element = {<h1>Dashboard</h1>}
                        />
                    </Route>
                </Routes>
            </MemoryRouter>
        );

        expect (
            screen.getByText("Dashboard")).toBeInTheDocument();
        
    });
});