 function LoginPage({ onLogin, onRegisterPage }) {

    function handleSubmit(event) {
        event.preventDefault();

        onLogin();
    }

    return (
        <div className="login-page">

            <div className="login-card">

                <div className="login-icon">
                    💬
                </div>

                <h1>Chat-IFC</h1>

                <p className="login-subtitle">
                    Acesse a plataforma de tutoria e suporte do IFC
                </p>

                <div className="login-tabs">

                   <button className="active">
                       Entrar
                   </button>

                    <button onClick={onRegisterPage}>
                    Cadastro
                    </button>

                </div>

                <form onSubmit={handleSubmit}>

                    <label>
                        E-mail ou Matrícula
                    </label>

                    <input
                        type="text"
                        placeholder="Digite seu e-mail ou matrícula"
                    />

                    <label>
                        Senha
                    </label>

                    <input
                        type="password"
                        placeholder="Digite sua senha"
                    />

                    <button
                        type="submit"
                        className="login-button"
                    >
                        Entrar
                    </button>

                </form>

                 <p className="register-text">
                     Ainda não tem uma conta?
                 <span onClick={onRegisterPage}>
                        {" "}Fazer Cadastro
                  </span>
                 </p>
            </div>

        </div>
    );
}

export default LoginPage;