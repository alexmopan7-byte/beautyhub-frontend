import { useState } from "react";
import { Plus, ImagePlus } from "lucide-react";

import { BaseModal } from "../../../layout/components/BaseModal";
import { useBusinessServiceOptions } from "../hooks/useBusinessServiceOptions";
import BusinessServiceImageManager from "./BusinessServiceImageManager";
import BusinessServiceOptionForm from "./BusinessServiceOptionForm";
import BusinessServiceOptionCard from "./BusinessServiceOptionCard";

import styles from "./BusinessServiceOptionsManager.module.css";

const initialForm = {
    name: "",
    description: "",
    price: "",
    durationMinutes: "",
};

export default function BusinessServiceOptionsManager({ businessId, offerId }) {
    const {
        options,
        isLoading,
        isSaving,
        updatingAvailabilityId,
        error,
        addOption,
        updateOption,
        changeOptionAvailability,
    } = useBusinessServiceOptions(businessId, offerId);

    const [activeModal, setActiveModal] = useState(null);
    const [formData, setFormData] = useState(initialForm);
    const [editingOptionId, setEditingOptionId] = useState(null);
    const [formError, setFormError] = useState("");
    const [successMessage, setSuccessMessage] = useState("");

    function handleChange(event) {
        const { name, value } = event.target;

        setFormData((previous) => ({
            ...previous,
            [name]: value,
        }));
    }

    function handleCreate() {
        resetForm();
        setActiveModal("create");
    }

    function resetForm() {
        setFormData(initialForm);
        setEditingOptionId(null);
        setFormError("");
        setSuccessMessage("");
    }

    function handleEdit(option) {
        setEditingOptionId(option.id);

        setFormData({
            name: option.name,
            description: option.description || "",
            price: String(option.price),
            durationMinutes: String(option.durationMinutes),
        });

        setFormError("");
        setSuccessMessage("");
        setActiveModal("edit");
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

        if (formData.price === "" || !Number.isFinite(price) || price < 0) {
            setFormError("Ingresa un precio válido igual o mayor que cero.");
            return;
        }

        if (
            formData.durationMinutes === "" ||
            !Number.isInteger(durationMinutes) ||
            durationMinutes <= 0
        ) {
            setFormError("Ingresa una duración válida en minutos.");
            return;
        }

        const optionData = {
            name,
            description: formData.description.trim() || null,
            price,
            durationMinutes,
        };

        try {
            if (editingOptionId) {
                await updateOption(editingOptionId, optionData);
                setSuccessMessage("Alternativa actualizada correctamente.");
            } else {
                await addOption(optionData);
                setSuccessMessage("Alternativa creada correctamente.");
            }

            resetForm();
        } catch (err) {
            setFormError(
                err.message || "No fue posible guardar la alternativa.",
            );
        }
    }

    async function handleAvailabilityChange(option) {
        setFormError("");
        setSuccessMessage("");

        try {
            await changeOptionAvailability(option.id, !option.isAvailable);

            setSuccessMessage(
                option.isAvailable
                    ? "Alternativa desactivada correctamente."
                    : "Alternativa activada correctamente.",
            );
            setActiveModal(null);
        } catch (err) {
            setFormError(
                err.message || "No fue posible cambiar la disponibilidad.",
            );
        }
    }

    return (
        <section className={styles.manager}>
            <header className={styles.header}>
                <div>
                    <span className={styles.eyebrow}>
                        CONFIGURACIÓN COMERCIAL
                    </span>

                    <h3>Alternativas comerciales</h3>

                    <p>
                        Crea diferentes modalidades de este servicio con precios
                        y duraciones independientes.
                    </p>
                </div>

                <span className={styles.counter}>
                    {options.length}{" "}
                    {options.length === 1 ? "alternativa" : "alternativas"}
                </span>
            </header>

            <button
                type="button"
                className={styles.primaryButton}
                onClick={handleCreate}
            >
                <Plus size={17} />
                Agregar alternativa
            </button>
            <section className={styles.galleryContainer}>
                <div>
                    <h4>Galería general del servicio</h4>

                    <p>
                        Administra fotografías de trabajos y resultados que
                        representan el servicio en general, sin asociarlas a una
                        alternativa comercial.
                    </p>
                </div>
                <button
                    type="button"
                    className={styles.actionButton}
                    onClick={() => setActiveModal("generalGallery")}
                >
                    <ImagePlus size={16} />
                    Gestionar galería general
                </button>
                {/* MODAL DEL FORMULARIO */}
                <BaseModal
                    isOpen={activeModal === "create" || activeModal === "edit"}
                    onClose={() => {
                        setActiveModal(null);
                        resetForm();
                    }}
                    title={
                        activeModal === "edit"
                            ? "Editar alternativa"
                            : "Agregar alternativa"
                    }
                    subtitle={
                        activeModal === "edit"
                            ? "Actualiza el precio, duración y descripción."
                            : "Configura una nueva modalidad de este servicio."
                    }
                >
                    <BusinessServiceOptionForm
                        offerId={offerId}
                        formData={formData}
                        editingOptionId={editingOptionId}
                        isSaving={isSaving}
                        formError={formError}
                        successMessage={successMessage}
                        error={error}
                        onChange={handleChange}
                        onSubmit={handleSubmit}
                        onCancel={() => {
                            setActiveModal(null);
                            resetForm();
                        }}
                    />
                </BaseModal>

                {/* MODAL DE LA GALERÍA GENERAL */}
                <BaseModal
                    isOpen={activeModal === "generalGallery"}
                    onClose={() => setActiveModal(null)}
                    title="Galería general del servicio"
                    subtitle="Administra las fotografías de trabajos y resultados del servicio."
                >
                    <BusinessServiceImageManager
                        businessId={businessId}
                        offerId={offerId}
                    />
                </BaseModal>
            </section>
            <div className={styles.optionList}>
                <h4>Alternativas registradas</h4>

                {isLoading ? (
                    <p className={styles.message}>Cargando alternativas...</p>
                ) : options.length === 0 ? (
                    <div className={styles.emptyState}>
                        <p>Todavía no has creado alternativas comerciales.</p>

                        <span>
                            Puedes ofrecer diferentes modalidades del servicio
                            con precios y duraciones propios.
                        </span>
                    </div>
                ) : (
                    options.map((option) => (
                        <BusinessServiceOptionCard
                            key={option.id}
                            option={option}
                            businessId={businessId}
                            offerId={offerId}
                            updatingAvailabilityId={updatingAvailabilityId}
                            onEdit={handleEdit}
                            onAvailabilityChange={handleAvailabilityChange}
                        />
                    ))
                )}
            </div>
        </section>
    );
}
