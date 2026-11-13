import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

import BusinessCard from "../../../layout/components/BusinessCard";
import styles from "./DashboardFeaturedBusiness.module.css";
import dashboardStyles from "../pages/ClientDashboardPage.module.css";

export default function DashboardFeaturedBusiness({ negocios = [] }) {
    // Si no hay negocios, evitamos renderizar una sección vacía por accesibilidad y SEO
    if (!negocios || negocios.length === 0) {
        return null;
    }

    return (
        <section
            className={dashboardStyles.section}
            aria-labelledby="salons-title"
        >
            <div className="container">
                {/* Encabezado de la Sección */}
                <header className={dashboardStyles.sectionHeader}>
                    <div className={dashboardStyles.sectionHeaderLeft}>
                        <h2
                            id="salons-title"
                            className={dashboardStyles.sectionTitle}
                        >
                            Cerca de ti
                        </h2>
                        <p className={dashboardStyles.sectionSubtitle}>
                            Negocios destacados en tu zona.
                        </p>
                    </div>
                    <Link
                        to="/explorar"
                        className={dashboardStyles.sectionLink}
                        aria-label="Ver todas las peluquerías y negocios destacados"
                    >
                        <span>Ver todas</span>
                        <ArrowRight
                            size={16}
                            aria-hidden="true"
                            className={dashboardStyles.sectionLinkIcon}
                        />
                    </Link>
                </header>

                {/* Lista de Tarjetas (Grid de salones) */}
                <div
                    className={styles.salons}
                    role="region"
                    aria-label="Lista de negocios destacados"
                >
                    {negocios.map((negocio) => (
                        <BusinessCard
                            key={negocio.id}
                            nombre={negocio.nombre}
                            categoria={negocio.categoria}
                            destacado={negocio.destacado}
                            zona={negocio.zona}
                            distancia={negocio.distancia}
                            precio={negocio.precio}
                            badgeText={negocio.badgeText}
                            calificacion={negocio.calificacion}
                            foto={negocio.foto}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
}
