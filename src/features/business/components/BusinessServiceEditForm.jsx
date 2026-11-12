import { useState } from "react";

import { useUpdateBusinessService } from "../hooks/useUpdateBusinessService";
import styles from "./BusinessServiceEditForm.module.css";

export default function BusinessServiceEditForm({
    businessId,
    service,
    onServiceUpdated,
    onCancel,
}) {
    const [price, setPrice] = useState(String(service.price));
    const [durationMinutes, setDurationMinutes] = useState(
        String(service.durationMinutes),
    );
    const [description, setDescription] = useState(service.description ?? "");

    const { updateService, isUpdating, error, success } =
        useUpdateBusinessService(businessId);

    async function handleSubmit(event) {
        event.preventDefault();

        const updatedService = await updateService(service.id, {
            price: Number(price),
            durationMinutes: Number(durationMinutes),
            description: description.trim(),
        });

        if (updatedService) {
            onServiceUpdated(updatedService);
        }
    }

    return (
        <form
            className={`form ${styles.formContainer}`}
            onSubmit={handleSubmit}
        >
            <h4 className={styles.title}>Editar oferta</h4>

            {error && (
                <p className="form-error" role="alert">
                    {error}
                </p>
            )}

            {success && (
                <p className="form-success" role="status">
                    {success}
                </p>
            )}

            <div className="form-field">
                <label
                    className="form-label"
                    htmlFor={`edit-price-${service.id}`}
                >
                    Precio (COP)
                </label>

                <input
                    className="form-control"
                    id={`edit-price-${service.id}`}
                    type="number"
                    min="0"
                    step="1"
                    value={price}
                    onChange={(event) => setPrice(event.target.value)}
                    required
                />
            </div>

            <div className="form-field">
                <label
                    className="form-label"
                    htmlFor={`edit-duration-${service.id}`}
                >
                    Duración (minutos)
                </label>

                <input
                    className="form-control"
                    id={`edit-duration-${service.id}`}
                    type="number"
                    min="1"
                    step="1"
                    value={durationMinutes}
                    onChange={(event) => setDurationMinutes(event.target.value)}
                    required
                />
            </div>

            <div className="form-field">
                <label
                    className="form-label"
                    htmlFor={`edit-description-${service.id}`}
                >
                    Descripción
                </label>

                <textarea
                    className="form-control form-textarea"
                    id={`edit-description-${service.id}`}
                    rows={3}
                    value={description}
                    onChange={(event) => setDescription(event.target.value)}
                    placeholder="Describe cómo realizas este servicio..."
                />
            </div>

            <div className="form-actions">
                <button
                    type="button"
                    className="button button-secondary"
                    onClick={onCancel}
                    disabled={isUpdating}
                >
                    Cancelar
                </button>

                <button
                    type="submit"
                    className="button button-primary"
                    disabled={
                        isUpdating ||
                        price.trim() === "" ||
                        !Number.isFinite(Number(price)) ||
                        Number(price) < 0 ||
                        durationMinutes.trim() === "" ||
                        !Number.isInteger(Number(durationMinutes)) ||
                        Number(durationMinutes) <= 0
                    }
                >
                    {isUpdating ? "Guardando..." : "Guardar cambios"}
                </button>
            </div>
        </form>
    );
}
