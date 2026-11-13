import { useState } from "react";
import { useParams } from "react-router-dom";

import { useBusinessServices } from "../hooks/useBusinessServices";
import ManageBusinessServiceForm from "../components/ManageBusinessServiceForm";
import ManageBusinessServiceCard from "../components/ManageBusinessServiceCard";

import styles from "./ManageBusinessServicesPage.module.css";
import shared from "./BusinessDashboardPage.module.css";

export default function ManageBusinessServicesPage() {
    const { businessId } = useParams();

    const {
        services,
        isLoading,
        error,
        addService,
        updateService,
        changeServiceAvailability,
    } = useBusinessServices(businessId);

    const [editingServiceId, setEditingServiceId] = useState(null);
    const [expandedManagerId, setExpandedManagerId] = useState(null);
    const [availabilityError, setAvailabilityError] = useState("");
    const [updatingAvailabilityId, setUpdatingAvailabilityId] = useState(null);

    async function handleAvailabilityChange(service) {
        const nextAvailability = !service.isAvailable;

        setAvailabilityError("");
        setUpdatingAvailabilityId(service.id);

        try {
            await changeServiceAvailability(service.id, nextAvailability);
        } catch (err) {
            setAvailabilityError(
                err.message || "No fue posible cambiar la disponibilidad.",
            );
        } finally {
            setUpdatingAvailabilityId(null);
        }
    }

    function toggleManager(serviceId) {
        setExpandedManagerId((current) =>
            current === serviceId ? null : serviceId,
        );
    }

    return (
        <main className={styles.page}>
            <header className={styles.pageHeader}>
                <div>
                    <h1 className={shared.pageTitle}>Gestionar servicios</h1>

                    <p className={shared.pageDescription}>
                        Publica tus servicios y administra las ofertas que tus
                        clientes podrán consultar.
                    </p>
                </div>

                <div className={styles.summary}>
                    <span className={styles.summaryLabel}>
                        Servicios publicados
                    </span>

                    <strong className={styles.summaryValue}>
                        {services.length}
                    </strong>
                </div>
            </header>

            <div className={styles.content}>
                <section className={styles.formSection}>
                    <div className={styles.sectionHeader}>
                        <h2>Publicar un servicio</h2>
                        <p>
                            Selecciona un servicio del catálogo y define su
                            precio y duración.
                        </p>
                    </div>

                    <ManageBusinessServiceForm
                        businessId={businessId}
                        onServiceCreated={addService}
                    />
                </section>

                <section className={styles.listSection}>
                    <div className={styles.sectionHeader}>
                        {availabilityError && (
                            <p className={styles.errorMessage} role="alert">
                                {availabilityError}
                            </p>
                        )}

                        <h2>Mis servicios</h2>
                        <p>Consulta las ofertas registradas para tu negocio.</p>
                    </div>

                    {isLoading && (
                        <p className={styles.message}>
                            Cargando los servicios publicados...
                        </p>
                    )}

                    {!isLoading && error && (
                        <p className={styles.errorMessage} role="alert">
                            {error}
                        </p>
                    )}

                    {!isLoading && !error && services.length === 0 && (
                        <div className={styles.emptyState}>
                            <h3>Aún no tienes servicios publicados</h3>
                            <p>
                                Cuando publiques tu primera oferta, aparecerá
                                aquí.
                            </p>
                        </div>
                    )}

                    {!isLoading && !error && services.length > 0 && (
                        <div className={styles.serviceList}>
                            {services.map((service) => (
                                <ManageBusinessServiceCardBusinessServiceCard
                                    key={service.id}
                                    service={service}
                                    businessId={businessId}
                                    isEditing={editingServiceId === service.id}
                                    isManagerExpanded={
                                        expandedManagerId === service.id
                                    }
                                    isUpdatingAvailability={
                                        updatingAvailabilityId !== null
                                    }
                                    onEdit={() =>
                                        setEditingServiceId(service.id)
                                    }
                                    onAvailabilityChange={
                                        handleAvailabilityChange
                                    }
                                    onToggleManager={() =>
                                        toggleManager(service.id)
                                    }
                                    onCancelEdit={() =>
                                        setEditingServiceId(null)
                                    }
                                    onServiceUpdated={(updatedService) => {
                                        updateService(updatedService);
                                        setEditingServiceId(null);
                                    }}
                                />
                            ))}
                        </div>
                    )}
                </section>
            </div>
        </main>
    );
}
