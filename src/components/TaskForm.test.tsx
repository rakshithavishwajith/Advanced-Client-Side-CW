import { describe, it, expect, vi } from "vitest";
import {render, screen} from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { fireEvent } from "@testing-library/react";
import TaskForm from "./TaskForm";

describe ("TaskForm" , () => {
    it("displays the task title input", () => {
        render(<TaskForm onAddTask={vi.fn()} />);

        expect (
            screen.getByLabelText(/task title/i)
        ).toBeInTheDocument();
    
    });
    
    it("rejects an empty title", async () =>{
        const user = userEvent.setup();
        const onAddTask = vi.fn();

        render(<TaskForm onAddTask={onAddTask} />);

        await user.click (
            screen.getByRole("button", {name : "Add Task"})
        );

        expect(
            screen.getByText("Task title is required")
        ).toBeInTheDocument();

        expect(onAddTask).not.toHaveBeenCalled();
    });

    it("rejects an empty description", async () => {
        const user = userEvent.setup();
        const onAddTask = vi.fn();

        render(<TaskForm onAddTask={onAddTask} />);

        await user.type (
            screen.getByLabelText(/task title/i),
            "Test task"
        );

        await user.click (
            screen.getByRole("button", {name : "Add Task"})
        );

        expect (
            screen.getByText("Task description is required")
        ).toBeInTheDocument();

        expect (onAddTask).not.toHaveBeenCalled();
    });

    it("submits a valid task", async () => {
        const user = userEvent.setup();
        const onAddTask = vi.fn();

        render (<TaskForm onAddTask={onAddTask} />);

        await user.type(
            screen.getByLabelText(/task title/i),
            "Test task"
        );

        await user.type(
            screen.getByLabelText(/description/i),
            "Test description"
        );


        fireEvent.change(
            screen.getByLabelText(/due date/i),
            {
                target : {value : "2027-01-01"}
            }
        );

        await user.click (
            screen.getByRole ("button" , {name : "Add Task"})
        );

        expect (onAddTask).toHaveBeenCalledWith(
            expect.objectContaining({
                title : "Test task",
                description : "Test description",
                priority : "Medium",
                status : "Pending",
                dueDate : "2027-01-01"
            })
        );
    });
});