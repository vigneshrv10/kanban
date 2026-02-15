import { render, screen, fireEvent } from "@testing-library/react";
import { BrowserRouter } from "react-router-dom";
import LoginPage from "../features/auth/LoginPage";
import { AuthProvider } from "../features/auth/AuthContext";
import { expect, test } from "vitest";

test("shows error for invalid login", () => {
    render(
        <BrowserRouter>
            <AuthProvider>
                <LoginPage />
            </AuthProvider>
        </BrowserRouter>
    );

    const emailInput = screen.getByPlaceholderText(/Email/i);
    const passwordInput = screen.getByPlaceholderText(/Password/i);
    const loginButton = screen.getByRole("button", { name: /login/i });

    fireEvent.change(emailInput, {
        target: { value: "wrong@test.com" },
    });

    fireEvent.change(passwordInput, {
        target: { value: "wrong" },
    });

    fireEvent.click(loginButton);

    expect(screen.getByText(/Invalid email or password/i)).toBeTruthy();
});
