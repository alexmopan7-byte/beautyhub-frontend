import { useState } from "react";

import { useServiceCatalog } from "../../hooks/useServiceCatalog";
import { useCreateBusinessService } from "../../hooks/useCreateBusinessService";

import styles from "./ManageBusinessServiceForm.module.css";

export default function ManageBusinessServiceForm({
    businessId,
    onServiceCreated,
}) {
    const {
        categories,
        isLoading: isCatalogLoading,
        error: catalogError,
    } = useServiceCatalog();

    const {
        createService,
        isSubmitting,
        error: submitError,
        success,
        setError,
        setSuccess,
    } = useCreateBusinessService(businessId);

    const [categoryId, setCategoryId] = useState("");
    const [serviceId, setServiceId] = useState("");
    const [price, setPrice] = useState("");
    const [durationMinutes, setDurationMinutes] = useState("30");
    const [description, setDescription] = useState("");

    const selectedCategory = categories.find(
        (category) => category.id === categoryId,
    );

    const availableServices = selectedCategory?.services ?? [];

    function handleCategoryChange(event) {
        setCategoryId(event.target.value);
        setServiceId("");
        setError("");
        setSuccess("");
    }

    async function handleSubmit(event) {
        event.preventDefault();

        setError("");
        setSuccess("");

        const createdService = await createService({
            serviceId,
            price: Number(price),
            durationMinutes: Number(durationMinutes),
            description: description.trim(),
        });

        if (createdService) {
            onServiceCreated?.(createdService);

            setServiceId("");
            setPrice("");
            setDurationMinutes("30");
            setDescription("");
        }
    }

    if (isCatalogLoading) {
        return <p>Cargando el catálogo de servicios...</p>;
    }

    if (catalogError) {
        return (
            <p role="alert">No se pudo cargar el catálogo: {catalogError}</p>
        );
    }

    return (
        <form className="form" onSubmit={handleSubmit}>
            {submitError && (
                <p className="form-error" role="alert">
                    {submitError}
                </p>
            )}

            {success && (
                <p className="form-success" role="status">
                    {success}
                </p>
            )}

            <div className="form-field">
                <label className="form-label" htmlFor="service-category">
                    Categoría <span className="form-required">*</span>
                </label>

                <select
                    id="service-category"
                    className="form-control"
                    value={categoryId}
                    onChange={handleCategoryChange}
                    required
                >
                    <option value="">Selecciona una categoría</option>

                    {categories.map((category) => (
                        <option key={category.id} value={category.id}>
                            {category.name}
                        </option>
                    ))}
                </select>
            </div>

            <div className="form-field">
                <label className="form-label" htmlFor="service-catalog">
                    Servicio <span className="form-required">*</span>
                </label>

                <select
                    id="service-catalog"
                    className="form-control"
                    value={serviceId}
                    onChange={(event) => {
                        setServiceId(event.target.value);
                        setError("");
                        setSuccess("");
                    }}
                    required
                    disabled={!categoryId || availableServices.length === 0}
                >
                    <option value="">Selecciona un servicio</option>

                    {availableServices.map((service) => (
                        <option key={service.id} value={service.id}>
                            {service.name}
                        </option>
                    ))}
                </select>

                {categoryId && availableServices.length === 0 && (
                    <p className="form-hint">
                        Esta categoría no tiene servicios disponibles.
                    </p>
                )}
            </div>

            <div className="form-field-pair">
                <div className="form-field">
                    <label className="form-label" htmlFor="service-price">
                        Precio (COP) <span className="form-required">*</span>
                    </label>

                    <input
                        id="service-price"
                        className="form-control"
                        type="number"
                        min="0"
                        step="1"
                        value={price}
                        onChange={(event) => setPrice(event.target.value)}
                        placeholder="Ej. 45000"
                        required
                    />
                </div>

                <div className="form-field">
                    <label className="form-label" htmlFor="service-duration">
                        Duración (minutos){" "}
                        <span className="form-required">*</span>
                    </label>

                    <input
                        id="service-duration"
                        className="form-control"
                        type="number"
                        min="1"
                        step="1"
                        value={durationMinutes}
                        onChange={(event) =>
                            setDurationMinutes(event.target.value)
                        }
                        required
                    />
                </div>
            </div>

            <div className="form-field">
                <label className="form-label" htmlFor="service-description">
                    Descripción{" "}
                    <span className="form-optional">(opcional)</span>
                </label>

                <textarea
                    id="service-description"
                    className={`form-control form-textarea`}
                    value={description}
                    onChange={(event) => setDescription(event.target.value)}
                    rows={4}
                    placeholder="Describe cómo realizas este servicio..."
                />
            </div>

            <button
                type="submit"
                className="button button-primary"
                disabled={
                    isSubmitting ||
                    !businessId ||
                    !serviceId ||
                    price === "" ||
                    Number(price) < 0 ||
                    !Number.isInteger(Number(durationMinutes)) ||
                    Number(durationMinutes) <= 0
                }
            >
                {isSubmitting ? "Publicando..." : "Publicar servicio"}
            </button>
        </form>
    );
}
