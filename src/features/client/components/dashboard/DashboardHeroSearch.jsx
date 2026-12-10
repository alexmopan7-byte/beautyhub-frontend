import { useState } from "react";
import { useNavigate } from "react-router-dom"; // 🔑 Hook para saltar de página en una SPA

import styles from "./DashboardHeroSearch.module.css";

export default function DashboardHeroSearch() {
    const [query, setQuery] = useState(""); // 🔑 Estado local para capturar el texto
    const navigate = useNavigate();

    const handleSearchSubmit = (e) => {
        e.preventDefault();

        const searchQuery = query.trim();

        const params = new URLSearchParams({
            mode: "services",
        });

        if (searchQuery) {
            params.set("q", searchQuery);
        }

        navigate(`/explorar?${params.toString()}`);
    };
    return (
        <section className={styles.hero}>
            {/* "container" se mantiene global para centrar el bloque en la pantalla */}
            <div className={`container ${styles.heroContent}`}>
                {/* Título Principal */}
                <h1 className={styles.heroTitle}>
                    Encuentra y reserva los mejores servicios de{" "}
                    <span>Belleza</span>
                </h1>

                {/* Descripción */}
                <p className={styles.heroDescription}>
                    Reserva citas al instante en peluquerías, barberías y
                    centros de estética cerca de ti. Sin llamadas, sin esperas.
                </p>

                {/* Buscador (Formulario) */}
                <form
                    className={styles.searchBox}
                    onSubmit={handleSearchSubmit}
                >
                    <div className={styles.searchBoxField}>
                        {/* Icono Lupa SVG (Se mantiene exactamente igual que tu código) */}
                        <svg
                            xmlns="http://www.w3.org"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            className={styles.searchBoxIcon}
                            aria-hidden="true"
                            width="20"
                            height="20"
                        >
                            <circle cx="11" cy="11" r="8"></circle>
                            <path d="m21 21-4.3-4.3"></path>
                        </svg>

                        <label
                            htmlFor="search-input"
                            className={styles.visuallyHidden}
                        >
                            Buscar servicios o negocios
                        </label>

                        <input
                            id="search-input"
                            type="text"
                            placeholder="¿Qué servicio buscas? (ej. Corte de cabello, Manicure, Spa...)"
                            className={styles.searchBoxInput}
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                        />
                    </div>

                    <button type="submit" className={styles.searchButton}>
                        Buscar
                    </button>
                </form>
            </div>
        </section>
    );
}
