import { useState } from "react";

import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import ChatPage from "./pages/chatPage";

import "./styles/LoginPage.css";

function App() {

    const [page, setPage] = useState("login");

    if (page === "login") {
        return (
            <LoginPage
                onLogin={() => setPage("chat")}
                onRegisterPage={() => setPage("register")}
            />
        );
    }

    if (page === "register") {
        return (
            <RegisterPage
                onRegister={() => setPage("chat")}
                onBackToLogin={() => setPage("login")}
            />
        );
    }

    return <ChatPage />;
}

export default App;