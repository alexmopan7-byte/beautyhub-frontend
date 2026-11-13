import { Link } from "react-router-dom";
import {
    Plus,
    Store,
    Building2,
    CheckCircle2,
    AlertCircle,
} from "lucide-react";

import { useMyBusinesses } from "../hooks/useMyBusinesses";
import DashboardMyBusiness from "../components/DashboardMyBusiness";

import styles from "./BusinessDashboardPage.module.css";

export default function BusinessDashboardPage() {
    const { businesses, isLoading, error } = useMyBusinesses();

    const activeBusinesses = businesses.filter(
        (business) => business.status === "active",
    ).length;

    const otherBusinesses = businesses.length - activeBusinesses;

    return (
        <section className={styles.dashboard}>
            <header className={styles.header}>
                <div>
                    <h1 className={styles.pageTitle}>
                        Bienvenido a tu espacio profesional
                    </h1>

                    <p className={styles.pageDescription}>
                        Administra tus establecimientos y continúa haciendo
                        crecer tu presencia en BeautyHub.
                    </p>
                </div>

                <Link
                    to="/profesional/negocios/nuevo"
                    className={styles.primaryButton}
                >
                    <Plus size={18} aria-hidden="true" />
                    Publicar negocio
                </Link>
            </header>

            {isLoading && (
                <p className={styles.message}>
                    Cargando tus establecimientos...
                </p>
            )}

            {!isLoading && error && (
                <p className={styles.error} role="alert">
                    {error}
                </p>
            )}

            {!isLoading && !error && (
                <>
                    {businesses.length > 0 ? (
                        <>
                            <section
                                className={styles.summary}
                                aria-label="Resumen de tus negocios"
                            >
                                <article className={styles.summaryCard}>
                                    <div className={styles.summaryValue}>
                                        <div className={styles.summaryIcon}>
                                            <Building2
                                                size={21}
                                                aria-hidden="true"
                                            />
                                        </div>
                                        <span>Total de negocios</span>
                                    </div>
                                    <strong>{businesses.length}</strong>
                                </article>

                                <article className={styles.summaryCard}>
                                    <div className={styles.summaryValue}>
                                        <div className={styles.summaryIcon}>
                                            <CheckCircle2
                                                size={21}
                                                aria-hidden="true"
                                            />
                                        </div>
                                        <span>Negocios activos</span>
                                    </div>
                                    <strong>{activeBusinesses}</strong>
                                </article>

                                <article className={styles.summaryCard}>
                                    <div className={styles.summaryValue}>
                                        <div className={styles.summaryIcon}>
                                            <AlertCircle
                                                size={21}
                                                aria-hidden="true"
                                            />
                                        </div>
                                        <span>Otros estados</span>
                                    </div>
                                    <strong>{otherBusinesses}</strong>
                                </article>
                            </section>

                            <section className={styles.businessSection}>
                                <div className={styles.sectionHeader}>
                                    <div>
                                        <h2>Mis negocios</h2>
                                        <p className={styles.pageDescription}>
                                            Gestiona tus establecimientos y
                                            mantén actualizada su información.
                                        </p>
                                    </div>
                                </div>

                                <div className={styles.grid}>
                                    {businesses.map((business) => (
                                        <DashboardMyBusiness
                                            key={business.id}
                                            business={business}
                                        />
                                    ))}
                                </div>
                            </section>
                        </>
                    ) : (
                        <div className={styles.welcomeCard}>
                            <div className={styles.iconWrapper}>
                                <Store size={28} />
                            </div>

                            <h2>Comienza con tu primer negocio</h2>

                            <p>
                                Añade el nombre, la ubicación, las categorías y
                                los detalles de tu establecimiento para comenzar
                                a construir tu presencia en BeautyHub.
                            </p>

                            <Link
                                to="/profesional/negocios/nuevo"
                                className={styles.primaryButton}
                            >
                                <Plus size={18} aria-hidden="true" />
                                Publicar mi negocio
                            </Link>
                        </div>
                    )}
                </>
            )}
        </section>
    );
}
