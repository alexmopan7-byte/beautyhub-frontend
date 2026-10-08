import React, { useState } from "react";
import { useNavigate } from "react-router-dom"; // 🔑 Hook para saltar de página en una SPA

import styles from "./HeroSearch.module.css";

export default function HeroSearch() {
    const [query, setQuery] = useState(""); // 🔑 Estado local para capturar el texto
    const navigate = useNavigate();

    const handleSearchSubmit = (e) => {
        e.preventDefault(); // Evitamos que la página se refresque por completo

        // Si el usuario no escribió nada, lo enviamos a explorar limpio
        if (!query.trim()) {
            navigate("/explorar");
            return;
        }

        // 🚀 REDIRECCIÓN INTELIGENTE: Viaja a la pantalla de exploración
        // pasándole el texto que escribió el usuario como un "estado invisible"
        navigate("/explorar", { state: { initialSearch: query.trim() } });
    };

    return (
        <section className={styles.hero}>
            {/* "container" se mantiene global para centrar el bloque en la pantalla */}
            <div className={`container ${styles.heroContent}`}>
                {/* Eyebrow / Etiqueta superior */}
                <div className={styles.heroEyebrow}>
                    ✨ Descubre lo mejor en tu ciudad
                </div>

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
                            xmlns="http://w3.org"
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
                            className="visually-hidden"
                            style={{ display: "none" }}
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
