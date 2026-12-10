import { useState } from "react";
import { Link, useOutletContext, useParams } from "react-router-dom";
import { ArrowLeft, Plus } from "lucide-react";

import { useBusinessServices } from "../hooks/useBusinessServices";
import { useBusinessServiceOptions } from "../hooks/useBusinessServiceOptions";

import BusinessServiceOptionCard from "../components/options/BusinessServiceOptionCard";
import BusinessServiceOptionForm from "../components/options/BusinessServiceOptionForm";

import { BaseModal } from "../../../shared/BaseModal";

import styles from "./ManageBusinessServiceOptionsPage.module.css";
import shared from "./BusinessDashboardPage.module.css";

const initialForm = {
    name: "",
    description: "",
    price: "",
    durationMinutes: "",
};

export default function ManageBusinessServiceOptionsPage() {
    const { businessId, offerId } = useParams();
    const { currentBusiness } = useOutletContext();

    // Información de la oferta principal.
    const {
        services,
        isLoading: isLoadingServices,
        error: servicesError,
    } = useBusinessServices(businessId);

    const service = services.find((item) => String(item.id) === offerId);

    // Alternativas comerciales de esta oferta.
    const {
        options,
        isLoading: isLoadingOptions,
        isSaving,
        updatingAvailabilityId,
        error: optionsError,
        addOption,
        updateOption,
        changeOptionAvailability,
    } = useBusinessServiceOptions(businessId, offerId);

    const [isModalOpen, setIsModalOpen] = useState(false);
    const [formData, setFormData] = useState(initialForm);
    const [editingOptionId, setEditingOptionId] = useState(null);
    const [formError, setFormError] = useState("");
    const [successMessage, setSuccessMessage] = useState("");

    const isLoading = isLoadingServices || isLoadingOptions;

    function resetForm() {
        setFormData(initialForm);
        setEditingOptionId(null);
        setFormError("");
    }

    function handleCreate() {
        resetForm();
        setSuccessMessage("");
        setIsModalOpen(true);
    }

    function handleEdit(option) {
        setFormData({
            name: option.name ?? "",
            description: option.description ?? "",
            price: String(option.price ?? ""),
            durationMinutes: String(option.durationMinutes ?? ""),
        });

        setEditingOptionId(option.id);
        setFormError("");
        setSuccessMessage("");
        setIsModalOpen(true);
    }

    function handleCloseModal() {
        setIsModalOpen(false);
        resetForm();
    }

    function handleChange(event) {
        const { name, value } = event.target;

        setFormData((current) => ({
            ...current,
            [name]: value,
        }));
    }

    async function handleSubmit(event) {
        event.preventDefault();

        setFormError("");
        setSuccessMessage("");

        const name = formData.name.trim();
        const price = Number(formData.price);
        const durationMinutes = Number(formData.durationMinutes);

        if (!name) {
            setFormError("El nombre de la alternativa es obligatorio.");
            return;
        }

        if (
            formData.price.trim() === "" ||
            !Number.isFinite(price) ||
            price < 0
        ) {
            setFormError("Ingresa un precio válido.");
            return;
        }

        if (
            formData.durationMinutes.trim() === "" ||
            !Number.isInteger(durationMinutes) ||
            durationMinutes <= 0
        ) {
            setFormError(
                "La duración debe ser un número entero mayor que cero.",
            );
            return;
        }

        const optionData = {
            name,
            description: formData.description.trim(),
            price,
            durationMinutes,
        };

        try {
            if (editingOptionId) {
                await updateOption(editingOptionId, optionData);
                setSuccessMessage("La alternativa se actualizó correctamente.");
            } else {
                await addOption(optionData);
                setSuccessMessage("La alternativa se creó correctamente.");
            }

            setIsModalOpen(false);
            resetForm();
        } catch (err) {
            setFormError(
                err.message || "No fue posible guardar la alternativa.",
            );
        }
    }

    async function handleAvailabilityChange(option) {
        const nextAvailability = !option.isAvailable;

        setSuccessMessage("");

        try {
            await changeOptionAvailability(option.id, nextAvailability);

            setSuccessMessage(
                nextAvailability
                    ? "La alternativa está disponible nuevamente."
                    : "La alternativa se desactivó correctamente.",
            );
        } catch {
            // El hook conserva el mensaje de error.
        }
    }

    if (isLoadingServices) {
        return (
            <main className={styles.page}>
                <p className={styles.message} role="status">
                    Cargando información del servicio...
                </p>
            </main>
        );
    }

    if (servicesError) {
        return (
            <main className={styles.page}>
                <p className={styles.errorMessage} role="alert">
                    {servicesError}
                </p>

                <Link
                    to={`/profesional/negocios/${businessId}/servicios`}
                    className={styles.backLink}
                >
                    <ArrowLeft size={17} aria-hidden="true" />
                    Volver a mis servicios
                </Link>
            </main>
        );
    }

    if (!service) {
        return (
            <main className={styles.page}>
                <h1 className={shared.pageTitle}>Servicio no encontrado</h1>

                <p className={styles.message}>
                    No encontramos esta oferta entre los servicios de tu
                    negocio.
                </p>

                <Link
                    to={`/profesional/negocios/${businessId}/servicios`}
                    className={styles.backLink}
                >
                    <ArrowLeft size={17} aria-hidden="true" />
                    Volver a mis servicios
                </Link>
            </main>
        );
    }

    return (
        <main className={styles.page}>
            <Link
                to={`/profesional/negocios/${businessId}/servicios`}
                className={styles.backLink}
            >
                <ArrowLeft size={17} aria-hidden="true" />
                Volver a mis servicios
            </Link>

            <header className={styles.pageHeader}>
                <div className={styles.headingContent}>
                    {currentBusiness && (
                        <p className={styles.businessName}>
                            {currentBusiness.name}
                        </p>
                    )}

                    <p className={styles.category}>{service.categoryName}</p>

                    <h1 className={shared.pageTitle}>{service.serviceName}</h1>

                    <p className={shared.pageDescription}>
                        Administra las alternativas comerciales de este
                        servicio. Puedes crear diferentes opciones con sus
                        propios precios y duraciones.
                    </p>
                </div>

                <div className={styles.summary}>
                    <span className={styles.summaryLabel}>
                        Alternativas registradas
                    </span>

                    <strong className={styles.summaryValue}>
                        {options.length}
                    </strong>
                </div>
            </header>

            <section className={styles.optionsSection}>
                <div className={styles.sectionHeader}>
                    <div>
                        <h2>Alternativas del servicio</h2>

                        <p>
                            Configura las opciones que tus clientes podrán
                            elegir.
                        </p>
                    </div>

                    <button
                        type="button"
                        className={styles.primaryButton}
                        onClick={handleCreate}
                    >
                        <Plus size={18} aria-hidden="true" />
                        Añadir alternativa
                    </button>
                </div>

                {successMessage && (
                    <p className={styles.successMessage} role="status">
                        {successMessage}
                    </p>
                )}

                {optionsError && (
                    <p className={styles.errorMessage} role="alert">
                        {optionsError}
                    </p>
                )}

                {isLoadingOptions && (
                    <p className={styles.message} role="status">
                        Cargando alternativas...
                    </p>
                )}

                {!isLoadingOptions && !optionsError && options.length === 0 && (
                    <div className={styles.emptyState}>
                        <h3>Este servicio aún no tiene alternativas</h3>

                        <p>
                            Puedes añadir opciones con diferentes precios,
                            duraciones o características para ofrecer más
                            posibilidades a tus clientes.
                        </p>

                        <button
                            type="button"
                            className={styles.emptyStateButton}
                            onClick={handleCreate}
                        >
                            <Plus size={17} aria-hidden="true" />
                            Añadir primera alternativa
                        </button>
                    </div>
                )}

                {!isLoadingOptions && options.length > 0 && (
                    <div className={styles.optionGrid}>
                        {options.map((option) => (
                            <BusinessServiceOptionCard
                                key={option.id}
                                option={option}
                                businessId={businessId}
                                offerId={offerId}
                                updatingAvailabilityId={updatingAvailabilityId}
                                onEdit={handleEdit}
                                onAvailabilityChange={handleAvailabilityChange}
                            />
                        ))}
                    </div>
                )}
            </section>

            <BaseModal
                isOpen={isModalOpen}
                onClose={handleCloseModal}
                title={
                    editingOptionId
                        ? "Editar alternativa"
                        : "Añadir alternativa"
                }
                subtitle={
                    editingOptionId
                        ? "Actualiza los datos de esta opción comercial."
                        : "Define el nombre, precio y duración de la nueva opción."
                }
            >
                <BusinessServiceOptionForm
                    offerId={offerId}
                    formData={formData}
                    editingOptionId={editingOptionId}
                    isSaving={isSaving}
                    formError={formError}
                    successMessage=""
                    error=""
                    onChange={handleChange}
                    onSubmit={handleSubmit}
                    onCancel={handleCloseModal}
                />
            </BaseModal>
        </main>
    );
}
