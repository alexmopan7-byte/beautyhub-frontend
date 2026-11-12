import { useEditBusiness } from "../hooks/useEditBusiness";

import styles from "./BusinessForm.module.css";
import shared from "../pages/BusinessDashboard.module.css";

export default function EditBusinessForm({ businessId }) {
    const {
        formData,
        categories,
        isLoading,
        isSubmitting,
        error,
        success,
        handleChange,
        handleCategoryChange,
        handleSubmit,
    } = useEditBusiness(businessId);

    if (isLoading) {
        return <p>Cargando información del negocio...</p>;
    }

    return (
        <form
            className={`form ${styles.formContainer}`}
            onSubmit={handleSubmit}
        >
            <div className={styles.heading}>
                <h1 className={shared.pageTitle}>Editar mi negocio</h1>
                <p className={shared.pageDescription}>
                    Actualiza la información de tu establecimiento en BeautyHub.
                </p>
            </div>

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

            <fieldset className={styles.fieldset}>
                <legend>Información del negocio</legend>

                <div className="form-field">
                    <label className="form-label" htmlFor="edit-business-name">
                        Nombre del negocio{" "}
                        <span className="form-required">*</span>
                    </label>
                    <input
                        id="edit-business-name"
                        className="form-control"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        maxLength={120}
                        required
                    />
                </div>

                <div className="form-field">
                    <label
                        className="form-label"
                        htmlFor="edit-business-description"
                    >
                        Descripción
                    </label>
                    <textarea
                        id="edit-business-description"
                        className="form-control form-textarea"
                        name="description"
                        value={formData.description}
                        onChange={handleChange}
                        rows={4}
                    />
                </div>

                <div className={styles.grid}>
                    <div className="form-field">
                        <label
                            className="form-label"
                            htmlFor="edit-business-city"
                        >
                            Ciudad <span className="form-required">*</span>
                        </label>
                        <input
                            id="edit-business-city"
                            className="form-control"
                            name="city"
                            value={formData.city}
                            onChange={handleChange}
                            maxLength={100}
                            required
                        />
                    </div>

                    <div className="form-field">
                        <label
                            className="form-label"
                            htmlFor="edit-business-zone"
                        >
                            Zona o barrio{" "}
                            <span className="form-required">*</span>
                        </label>
                        <input
                            id="edit-business-zone"
                            className="form-control"
                            name="zone"
                            value={formData.zone}
                            onChange={handleChange}
                            maxLength={120}
                            required
                        />
                    </div>
                </div>

                <div className="form-field">
                    <label
                        className="form-label"
                        htmlFor="edit-business-address"
                    >
                        Dirección
                    </label>
                    <input
                        id="edit-business-address"
                        className="form-control"
                        name="address"
                        value={formData.address}
                        onChange={handleChange}
                    />
                </div>

                <div className="form-field">
                    <label className="form-label" htmlFor="edit-business-phone">
                        Teléfono de contacto
                    </label>
                    <input
                        id="edit-business-phone"
                        className="form-control"
                        name="phone"
                        type="tel"
                        value={formData.phone}
                        onChange={handleChange}
                        maxLength={30}
                    />
                </div>
            </fieldset>

            <fieldset className={styles.fieldset}>
                <legend>Servicios y categorías</legend>

                <p className="form-hint">
                    Selecciona entre 1 y 5 categorías. *
                </p>

                {categories.length === 0 ? (
                    <p>No hay categorías disponibles.</p>
                ) : (
                    <div className={styles.categoryList}>
                        {categories.map((category) => {
                            const isSelected = formData.categoryIds.includes(
                                category.id,
                            );

                            return (
                                <label
                                    key={category.id}
                                    className={styles.category}
                                >
                                    <input
                                        type="checkbox"
                                        checked={isSelected}
                                        disabled={
                                            !isSelected &&
                                            formData.categoryIds.length >= 5
                                        }
                                        onChange={(event) =>
                                            handleCategoryChange(
                                                category.id,
                                                event.target.checked,
                                            )
                                        }
                                    />

                                    <span>
                                        <strong>{category.name}</strong>
                                        <small>{category.description}</small>
                                    </span>
                                </label>
                            );
                        })}
                    </div>
                )}

                <div className="form-field">
                    <label
                        className="form-label"
                        htmlFor="edit-business-featured-service"
                    >
                        Servicio destacado
                    </label>
                    <input
                        id="edit-business-featured-service"
                        className="form-control"
                        name="featuredService"
                        value={formData.featuredService}
                        onChange={handleChange}
                        maxLength={150}
                    />
                </div>

                <div className="form-field">
                    <label
                        className="form-label"
                        htmlFor="edit-business-price-from"
                    >
                        Precio inicial (COP)
                    </label>
                    <input
                        id="edit-business-price-from"
                        className="form-control"
                        name="priceFrom"
                        type="number"
                        min="0"
                        step="any"
                        value={formData.priceFrom}
                        onChange={handleChange}
                    />
                </div>
            </fieldset>

            <button
                className={`button button-primary`}
                type="submit"
                disabled={isSubmitting || categories.length === 0}
            >
                {isSubmitting ? "Guardando cambios..." : "Guardar cambios"}
            </button>
        </form>
    );
}
