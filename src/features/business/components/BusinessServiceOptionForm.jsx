import styles from "./BusinessServiceOptionForm.module.css";

export default function BusinessServiceOptionForm({
    offerId,
    formData,
    editingOptionId,
    isSaving,
    formError,
    successMessage,
    error,
    onChange,
    onSubmit,
    onCancel,
}) {
    return (
        <form className="form" onSubmit={onSubmit}>
            <div className={styles.formGrid}>
                <div className="form-field">
                    <label
                        className="form-label"
                        htmlFor={`option-name-${offerId}`}
                    >
                        Nombre de la alternativa
                    </label>

                    <input
                        className="form-control"
                        id={`option-name-${offerId}`}
                        name="name"
                        type="text"
                        value={formData.name}
                        onChange={onChange}
                        maxLength={100}
                        placeholder="Ej. Balayage platinado"
                        required
                        disabled={isSaving}
                    />
                </div>

                <div className="form-field">
                    <label
                        className="form-label"
                        htmlFor={`option-description-${offerId}`}
                    >
                        Descripción{" "}
                        <span className="form-optional">(opcional)</span>
                    </label>

                    <textarea
                        className="form-control form-textarea"
                        id={`option-description-${offerId}`}
                        name="description"
                        value={formData.description}
                        onChange={onChange}
                        placeholder="Describe las características de esta alternativa."
                        maxLength={2000}
                        disabled={isSaving}
                    />
                </div>

                <div className="form-field">
                    <label
                        className="form-label"
                        htmlFor={`option-price-${offerId}`}
                    >
                        Precio (COP)
                    </label>

                    <input
                        className="form-control"
                        id={`option-price-${offerId}`}
                        name="price"
                        type="number"
                        min="0"
                        step="1"
                        value={formData.price}
                        onChange={onChange}
                        placeholder="300000"
                        required
                        disabled={isSaving}
                    />
                </div>

                <div className="form-field">
                    <label
                        className="form-label"
                        htmlFor={`option-duration-${offerId}`}
                    >
                        Duración (minutos)
                    </label>

                    <input
                        className="form-control"
                        id={`option-duration-${offerId}`}
                        name="durationMinutes"
                        type="number"
                        min="1"
                        step="1"
                        value={formData.durationMinutes}
                        onChange={onChange}
                        placeholder="210"
                        required
                        disabled={isSaving}
                    />
                </div>
            </div>

            {formError && (
                <p className="form-error" role="alert">
                    {formError}
                </p>
            )}

            {successMessage && (
                <p className="form-success" role="status">
                    {successMessage}
                </p>
            )}

            {error && !formError && (
                <p className="form-error" role="alert">
                    {error}
                </p>
            )}

            <div className="form-actions">
                <button
                    type="submit"
                    className={`button button-primary ${styles.actionButton}`}
                    disabled={isSaving}
                >
                    {isSaving
                        ? "Guardando..."
                        : editingOptionId
                          ? "Guardar cambios"
                          : "Crear alternativa"}
                </button>

                {editingOptionId && (
                    <button
                        type="button"
                        className={`button button-secondary ${styles.actionButton}`}
                        onClick={onCancel}
                        disabled={isSaving}
                    >
                        Cancelar
                    </button>
                )}
            </div>
        </form>
    );
}
