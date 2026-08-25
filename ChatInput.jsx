import { useState } from "react";

function ChatInput({ onSend }) {

    const [text, setText] = useState("");

    function handleSubmit(event) {

        event.preventDefault();

        onSend(text);

        setText("");
    }

    return (

        <form
            className="chat-input"
            onSubmit={handleSubmit}
        >

            <input
                type="text"
                placeholder="Digite sua mensagem..."
                value={text}
                onChange={(event) => setText(event.target.value)}
            />

            <button type="submit">
                ➜
            </button>

        </form>

    );
}

export default ChatInput;