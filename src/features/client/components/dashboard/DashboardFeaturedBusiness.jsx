import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

import BusinessCard from "../BusinessCard";
import styles from "./DashboardFeaturedBusiness.module.css";
import dashboardStyles from "../../pages/ClientDashboardPage.module.css";

export default function DashboardFeaturedBusiness({ negocios = [] }) {
    if (!negocios || negocios.length === 0) {
        return null;
    }

    return (
        <section
            className={dashboardStyles.section}
            aria-labelledby="salons-title"
        >
            <div className="container">
                <header className={dashboardStyles.sectionHeader}>
                    <div className={dashboardStyles.sectionHeaderLeft}>
                        <h2
                            id="salons-title"
                            className={dashboardStyles.sectionTitle}
                        >
                            Establecimientos para descubrir
                        </h2>

                        <p className={dashboardStyles.sectionSubtitle}>
                            Conoce algunos de los establecimientos disponibles
                            en BeautyHub.
                        </p>
                    </div>

                    <Link
                        to="/explorar"
                        className={dashboardStyles.sectionLink}
                        aria-label="Ver todos los establecimientos"
                    >
                        <span>Ver todos</span>

                        <ArrowRight
                            size={16}
                            aria-hidden="true"
                            className={dashboardStyles.sectionLinkIcon}
                        />
                    </Link>
                </header>

                <div
                    className={styles.salons}
                    role="region"
                    aria-label="Lista de establecimientos"
                >
                    {negocios.map((negocio) => (
                        <BusinessCard
                            key={negocio.id}
                            id={negocio.id}
                            nombre={negocio.nombre}
                            categoria={negocio.categoria}
                            zona={negocio.zona}
                            foto={negocio.foto}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
}
