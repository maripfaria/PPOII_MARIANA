function RegisterPage({ onRegister, onBackToLogin }) {

    function handleSubmit(event) {
        event.preventDefault();

        onRegister();
    }

    return (
        <div className="login-page">

            <div className="login-card">

                <div className="login-icon">
                    💬
                </div>

                <h1>Criar conta</h1>

                <p className="login-subtitle">
                    Crie sua conta para acessar o Chat-IFC
                </p>

                <form onSubmit={handleSubmit}>

                    <label>
                        Nome completo
                    </label>

                    <input
                        type="text"
                        placeholder="Digite seu nome completo"
                        required
                    />

                    <label>
                        E-mail
                    </label>

                    <input
                        type="email"
                        placeholder="Digite seu e-mail"
                        required
                    />

                    <label>
                        Matrícula
                    </label>

                    <input
                       type="matricula"
                       placeholder="Digite sua matrícula"
                    />

                    <label>
                        Senha
                    </label>

                    <input
                        type="password"
                        placeholder="Crie uma senha"
                        required
                    />

                    <label>
                        Confirmar senha
                    </label>

                    <input
                        type="password"
                        placeholder="Digite a senha novamente"
                        required
                    />

                    <button
                        type="submit"
                        className="login-button"
                    >
                        Criar conta
                    </button>

                </form>

                <p className="register-text">
                    Já possui uma conta?
                    <span onClick={onBackToLogin}>
                        {" "}Voltar para o login
                    </span>
                </p>

            </div>

        </div>
    );
}

export default RegisterPage;