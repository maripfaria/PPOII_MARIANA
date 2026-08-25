import { useState } from "react";

function Header() {

    const [tutoriaAtiva, setTutoriaAtiva] = useState(true);

    function alternarTutoria() {
        setTutoriaAtiva(!tutoriaAtiva);
    }

    return (
        <header className="header">

            <div className="header-title">

                <button className="menu-button">
                    ☰
                </button>

                <h1>Chat-IFC</h1>

            </div>

            <button
                className={`tutoria-button ${tutoriaAtiva ? "ativo" : ""}`}
                onClick={alternarTutoria}
            >
                {tutoriaAtiva
                    ? "Modo Tutoria"
                    : "Modo Normal"
                }
            </button>

        </header>
    );
}

export default Header;