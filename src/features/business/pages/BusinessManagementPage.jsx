import { Link, useOutletContext, useParams } from "react-router-dom";
import {
    ArrowLeft,
    MapPin,
    Phone,
    Tag,
    Pencil,
    Images,
    Scissors,
    ExternalLink,
    Store,
} from "lucide-react";

import styles from "./BusinessManagementPage.module.css";

const statusLabels = {
    active: "Activo",
    suspended: "Suspendido",
    closed: "Cerrado",
};

export default function BusinessManagementPage() {
    const { businessId } = useParams();

    const context = useOutletContext() || {};

    const { businesses = [], isLoading = true, error = "" } = context;

    const business = businesses.find((item) => item.id === businessId);

    if (isLoading) {
        return (
            <p className={styles.message}>
                Cargando información del negocio...
            </p>
        );
    }

    if (error) {
        return (
            <p className={styles.error} role="alert">
                {error}
            </p>
        );
    }

    if (!business) {
        return (
            <section className={styles.notFound}>
                <Store size={36} aria-hidden="true" />

                <h1>Negocio no encontrado</h1>

                <p>No encontramos este establecimiento entre tus negocios.</p>

                <Link to="/profesional">
                    <ArrowLeft size={17} aria-hidden="true" />
                    Volver a mis negocios
                </Link>
            </section>
        );
    }

    const statusLabel = statusLabels[business.status] || business.status;

    return (
        <section className={styles.page}>
            <Link to="/profesional" className={styles.backLink}>
                <ArrowLeft size={17} aria-hidden="true" />
                Mis negocios
            </Link>

            <header className={styles.header}>
                <div className={styles.cover}>
                    {business.photoUrl ? (
                        <img
                            src={business.photoUrl}
                            alt={`Portada de ${business.name}`}
                        />
                    ) : (
                        <Store size={42} aria-hidden="true" />
                    )}
                </div>

                <div className={styles.businessHeading}>
                    <span
                        className={`${styles.status} ${
                            styles[business.status] || ""
                        }`}
                    >
                        {statusLabel}
                    </span>

                    <h1>{business.name}</h1>
                </div>
            </header>

            <section className={styles.managementSection}>
                <div className={styles.sectionHeading}>
                    <h2>Administración del negocio</h2>
                    <p>
                        Gestiona los servicios, la información y la presencia de
                        tu establecimiento en BeautyHub.
                    </p>
                </div>

                <Link
                    to={`/profesional/negocios/${business.id}/servicios`}
                    className={styles.servicesCard}
                >
                    <div className={styles.servicesIcon}>
                        <Scissors size={28} aria-hidden="true" />
                    </div>

                    <div className={styles.servicesContent}>
                        <h3>Administrar servicios</h3>

                        <p>
                            Publica y administra tus servicios y ofertas.
                            Configura precios, duraciones, alternativas y
                            fotografías para mostrar a tus clientes lo que
                            ofreces.
                        </p>
                    </div>
                </Link>

                <div className={styles.secondaryGrid}>
                    <Link
                        to={`/profesional/negocios/${business.id}/editar`}
                        className={styles.actionCard}
                    >
                        <Pencil aria-hidden="true" />

                        <h3>Editar información</h3>

                        <p>
                            Actualiza los datos, la descripción y los detalles
                            de tu establecimiento.
                        </p>
                    </Link>

                    <Link
                        to={`/profesional/negocios/${business.id}/galeria`}
                        className={styles.actionCard}
                    >
                        <Images aria-hidden="true" />

                        <h3>Galería</h3>

                        <p>
                            Administra las fotografías que muestran tu negocio y
                            su trabajo.
                        </p>
                    </Link>
                </div>

                <Link
                    to={`/negocios/${business.id}`}
                    className={styles.publicProfileLink}
                >
                    <ExternalLink size={17} aria-hidden="true" />

                    <span>
                        <strong>Ver perfil público</strong>
                        <small>
                            Consulta cómo ven tu establecimiento los clientes.
                        </small>
                    </span>
                </Link>
            </section>

            <section className={styles.infoSection}>
                <div className={styles.sectionHeading}>
                    <h2>Información del negocio</h2>
                    <p>Datos generales registrados de tu negocio.</p>
                </div>
                <h4>Descripción</h4>
                <p className={styles.businessDescription}>
                    {business.description ||
                        "Este establecimiento todavía no tiene descripción."}
                </p>

                <div className={styles.infoGrid}>
                    {(business.zone || business.city) && (
                        <div className={styles.infoItem}>
                            <MapPin aria-hidden="true" />
                            <div>
                                <span>Ubicación</span>
                                <strong>
                                    {[business.zone, business.city]
                                        .filter(Boolean)
                                        .join(", ")}
                                </strong>
                            </div>
                        </div>
                    )}

                    {business.address && (
                        <div className={styles.infoItem}>
                            <Store aria-hidden="true" />
                            <div>
                                <span>Dirección</span>
                                <strong>{business.address}</strong>
                            </div>
                        </div>
                    )}

                    {business.phone && (
                        <div className={styles.infoItem}>
                            <Phone aria-hidden="true" />
                            <div>
                                <span>Teléfono</span>
                                <strong>{business.phone}</strong>
                            </div>
                        </div>
                    )}

                    {business.categories?.length > 0 && (
                        <div className={styles.infoItem}>
                            <Tag aria-hidden="true" />
                            <div>
                                <span>Categorías</span>
                                <strong>
                                    {business.categories
                                        .map((category) => category.name)
                                        .join(", ")}
                                </strong>
                            </div>
                        </div>
                    )}
                </div>
            </section>
        </section>
    );
}
