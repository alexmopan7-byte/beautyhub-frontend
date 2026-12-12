import { useState } from "react";
import { Link, useParams, useLocation } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

import { useBusinessServiceDetail } from "../hooks/useBusinessServiceDetail";

import ServiceDetailHeader from "../components/service-detail/ServiceDetailHeader";
import ServiceDetailMain from "../components/service-detail/ServiceDetailMain";
import ServiceDetailOption from "../components/service-detail/ServiceDetailOption";
import ServiceDetailSelector from "../components/service-detail/ServiceDetailSelector";

import LoadingState from "../../../shared/LoadingState";

import styles from "./BusinessServiceDetailPage.module.css";

function formatPrice(price) {
    return new Intl.NumberFormat("es-CO", {
        style: "currency",
        currency: "COP",
        maximumFractionDigits: 0,
    }).format(Number(price));
}

export default function BusinessServiceDetailPage() {
    const { businessId, offerId } = useParams();

    const location = useLocation();

    const returnToExplore =
        location.state?.returnToType === "explore" &&
        typeof location.state?.returnTo === "string" &&
        location.state.returnTo.startsWith("/explorar");

    const { business, service, isLoading, error, imagesError } =
        useBusinessServiceDetail(businessId, offerId);

    const [selection, setSelection] = useState({
        offerId,
        optionId: null,
    });

    const selectedOptionId =
        selection.offerId === offerId ? selection.optionId : null;

    const handleSelectOption = (optionId) => {
        setSelection({
            offerId,
            optionId,
        });
    };

    if (isLoading) {
        return <LoadingState message="Cargando detalles del servicio..." />;
    }

    if (error || !business || !service) {
        return (
            <main className={styles.page}>
                <p className={styles.error} role="alert">
                    {error || "No encontramos este servicio."}
                </p>

                <Link to="/explorar" className={styles.backLink}>
                    <ArrowLeft size={18} aria-hidden="true" />
                    Volver a explorar
                </Link>
            </main>
        );
    }

    // Solo mostrar alternativas que el negocio tenga disponibles.
    const availableOptions = (service.options ?? []).filter(
        (option) => option.isAvailable === true,
    );

    // La selección solo puede corresponder a una alternativa disponible.
    const selectedOption =
        availableOptions.find((option) => option.id === selectedOptionId) ??
        null;

    return (
        <main className={styles.page}>
            <Link
                to={
                    returnToExplore
                        ? location.state.returnTo
                        : `/negocios/${business.id}`
                }
                className={styles.backLink}
            >
                <ArrowLeft size={18} aria-hidden="true" />
                {returnToExplore
                    ? "Volver a resultados"
                    : `Volver al perfil de ${business.name}`}
            </Link>

            <section className={styles.detail}>
                <ServiceDetailHeader business={business} />

                {availableOptions.length > 0 ? (
                    <div className={styles.detailBody}>
                        <ServiceDetailSelector
                            service={service}
                            options={availableOptions}
                            selectedOptionId={selectedOption?.id ?? null}
                            onSelect={handleSelectOption}
                        />

                        <div className={styles.content}>
                            {selectedOption ? (
                                <ServiceDetailOption
                                    option={selectedOption}
                                    serviceName={service.serviceName}
                                    images={service.images ?? []}
                                    formatPrice={formatPrice}
                                />
                            ) : (
                                <ServiceDetailMain
                                    service={service}
                                    formatPrice={formatPrice}
                                />
                            )}
                        </div>
                    </div>
                ) : (
                    <div className={styles.content}>
                        <ServiceDetailMain
                            service={service}
                            formatPrice={formatPrice}
                        />
                    </div>
                )}
            </section>

            {imagesError && (
                <p className={styles.imagesError} role="status">
                    {imagesError}
                </p>
            )}
        </main>
    );
}
