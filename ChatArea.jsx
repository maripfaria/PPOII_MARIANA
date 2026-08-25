function ChatArea({ messages }) {

    return (

        <main className="chat-area">

            {messages.length === 0 ? (

                <div className="welcome">

                    <h2>
                        Olá! 
                    </h2>

                    <p>
                        Sou o assistente virtual do Chat-IFC.
                    </p>

                    <p>
                        Posso ajudá-lo com informações,
                        serviços e dúvidas sobre o IFC.
                    </p>

                </div>

            ) : (

                <div className="messages">

                    {messages.map((message) => (

                        <div
                            key={message.id}
                            className={`message ${message.sender}`}
                        >
                            {message.text}
                        </div>

                    ))}

                </div>

            )}

        </main>

    );
}

export default ChatArea;