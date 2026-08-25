import { useState } from "react";

import Header from "../components/Header";
import Sidebar from "../components/Sidebar";
import ChatArea from "../components/ChatArea";
import ChatInput from "../components/ChatInput";

import "../styles/ChatPage.css";

function ChatPage() {

    const [messages, setMessages] = useState([]);

    function getBotResponse(text) {

        const message = text.toLowerCase();

        if (
            message.includes("biblioteca") ||
            message.includes("bibliotecária") ||
            message.includes("horário da biblioteca")
        ) {
            return "A biblioteca funciona das 7h30 às 22h30.";
        }

        if (
            message.includes("sisae") ||
            message.includes("assistência estudantil")
        ) {
            return "A SISAE fica no bloco E, próximo à cantina.";
        }

        if (
            message.includes("horário das aulas") ||
            message.includes("horário de aula") ||
            message.includes("aulas")
        ) {
            return "Os horários das aulas são divididos em turnos: matutino, vespertino e noturno, conforme cada curso técnico ou superior.";
        }

        if (
            message.includes("oi") ||
            message.includes("olá") ||
            message.includes("ola")
        ) {
            return "Olá! 👋 Como posso ajudar você?";
        }

        return "Desculpe, ainda não tenho essa informação cadastrada. Tente perguntar sobre a biblioteca, a SISAE ou os horários das aulas.";
    }


    function sendMessage(text) {

        if (text.trim() === "") {
            return;
        }

        const userMessage = {
            id: Date.now(),
            text: text,
            sender: "user"
        };

        const botMessage = {
            id: Date.now() + 1,
            text: getBotResponse(text),
            sender: "bot"
        };

        setMessages((currentMessages) => [
            ...currentMessages,
            userMessage,
            botMessage
        ]);
    }


    return (

        <div className="chat-page">

            <Header />

            <Sidebar />

            <ChatArea messages={messages} />

            <ChatInput onSend={sendMessage} />

        </div>

    );
}

export default ChatPage;