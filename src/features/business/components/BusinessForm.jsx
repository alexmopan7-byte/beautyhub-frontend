import { usePublishBusiness } from "../hooks/usePublishBusiness";
import styles from "./BusinessForm.module.css";

export default function BusinessForm() {
    const {
        formData,
        categories,
        isLoadingCategories,
        isSubmitting,
        error,
        success,
        selectedImages,
        galleryError,
        handleChange,
        handleCategoryChange,
        handleImageChange,
        handleRemoveImage,
        handleSubmit,
        uploadProgress,
        uploadSummary,
        failedImages,
        handleRetryUploads,
    } = usePublishBusiness();

    return (
        <form
            className={`form ${styles.formContainer}`}
            onSubmit={handleSubmit}
        >
            <div className={styles.heading}>
                <h1>Publicar mi negocio</h1>
                <p className="form-hint">
                    Registra tu establecimiento para que los clientes puedan
                    conocer tus servicios.
                </p>
            </div>

            {error && (
                <div className="form-error" role="alert">
                    {error}
                </div>
            )}

            {success && (
                <div className="form-success" role="status">
                    {success}
                </div>
            )}

            {isSubmitting && uploadProgress.total > 0 && (
                <section
                    className={styles.uploadPanel}
                    aria-live="polite"
                    aria-label="Progreso de carga de fotografías"
                >
                    <div className={styles.uploadHeading}>
                        <strong>Subiendo fotografías...</strong>

                        <span>
                            {uploadProgress.uploaded} de {uploadProgress.total}{" "}
                            procesadas
                        </span>
                    </div>

                    <progress
                        className={styles.uploadProgressBar}
                        value={uploadProgress.uploaded}
                        max={uploadProgress.total}
                    />
                </section>
            )}

            {uploadSummary && (
                <section className={styles.uploadPanel}>
                    <h2 className={styles.uploadTitle}>
                        Resultado de las fotografías
                    </h2>

                    <div className={styles.uploadResults}>
                        {uploadSummary.results.map((image, index) => (
                            <div
                                className={styles.uploadResult}
                                key={`${image.fileName}-${index}`}
                            >
                                <span
                                    className={
                                        image.success
                                            ? styles.uploadStatusSuccess
                                            : styles.uploadStatusError
                                    }
                                    aria-label={
                                        image.success
                                            ? "Subida correctamente"
                                            : "Error al subir"
                                    }
                                >
                                    {image.success ? "✓" : "✕"}
                                </span>

                                <div className={styles.uploadResultInfo}>
                                    <strong>{image.fileName}</strong>

                                    <small>
                                        {image.success
                                            ? "Subida correctamente"
                                            : image.message ||
                                              "No se pudo subir"}
                                    </small>
                                </div>
                            </div>
                        ))}
                    </div>

                    {failedImages.length > 0 && (
                        <button
                            className={styles.retryButton}
                            type="button"
                            onClick={handleRetryUploads}
                            disabled={isSubmitting}
                        >
                            {isSubmitting
                                ? "Reintentando..."
                                : `Reintentar ${failedImages.length} imagen(es)`}
                        </button>
                    )}
                </section>
            )}

            <fieldset className={styles.fieldset}>
                <legend>Información del negocio</legend>

                <div className="form-field">
                    <label className="form-label" htmlFor="business-name">
                        Nombre del negocio *
                    </label>

                    <input
                        className="form-control"
                        id="business-name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Ej. Studio Lumina"
                        maxLength={120}
                        required
                    />
                </div>

                <div className="form-field">
                    <label
                        className="form-label"
                        htmlFor="business-description"
                    >
                        Descripción
                    </label>

                    <textarea
                        className="form-control form-textarea"
                        id="business-description"
                        name="description"
                        value={formData.description}
                        onChange={handleChange}
                        placeholder="Describe los servicios y la experiencia que ofreces."
                        rows={4}
                    />
                </div>

                <div className={styles.grid}>
                    <div className="form-field">
                        <label className="form-label" htmlFor="business-city">
                            Ciudad *
                        </label>

                        <input
                            className="form-control"
                            id="business-city"
                            name="city"
                            value={formData.city}
                            onChange={handleChange}
                            maxLength={100}
                            required
                        />
                    </div>

                    <div className="form-field">
                        <label className="form-label" htmlFor="business-zone">
                            Zona o barrio *
                        </label>

                        <input
                            className="form-control"
                            id="business-zone"
                            name="zone"
                            value={formData.zone}
                            onChange={handleChange}
                            placeholder="Ej. San Fernando"
                            maxLength={120}
                            required
                        />
                    </div>
                </div>

                <div className="form-field">
                    <label className="form-label" htmlFor="business-address">
                        Dirección
                    </label>

                    <input
                        className="form-control"
                        id="business-address"
                        name="address"
                        value={formData.address}
                        onChange={handleChange}
                        placeholder="Dirección del establecimiento"
                    />
                </div>

                <div className="form-field">
                    <label className="form-label" htmlFor="business-phone">
                        Teléfono de contacto
                    </label>

                    <input
                        className="form-control"
                        id="business-phone"
                        name="phone"
                        type="tel"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="Número de contacto"
                        maxLength={30}
                    />
                </div>
            </fieldset>

            <fieldset className={styles.fieldset}>
                <legend>Servicios y categorías</legend>

                <p className="form-hint">
                    Selecciona las categorías que describen tu negocio. *
                </p>

                {isLoadingCategories ? (
                    <p className="form-hint">Cargando categorías...</p>
                ) : categories.length === 0 ? (
                    <p className="form-hint">
                        No hay categorías disponibles. Inténtalo más tarde.
                    </p>
                ) : (
                    <div className={styles.categoryList}>
                        {categories.map((category) => (
                            <label
                                key={category.id}
                                className={styles.category}
                            >
                                <input
                                    type="checkbox"
                                    checked={formData.categoryIds.includes(
                                        category.id,
                                    )}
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
                        ))}
                    </div>
                )}

                <div className="form-field">
                    <label
                        className="form-label"
                        htmlFor="business-featured-service"
                    >
                        Servicio destacado
                    </label>

                    <input
                        className="form-control"
                        id="business-featured-service"
                        name="featuredService"
                        value={formData.featuredService}
                        onChange={handleChange}
                        placeholder="Ej. Balayage"
                        maxLength={150}
                    />
                </div>

                <div className="form-field">
                    <label className="form-label" htmlFor="business-price-from">
                        Precio inicial (COP)
                    </label>

                    <input
                        className="form-control"
                        id="business-price-from"
                        name="priceFrom"
                        type="number"
                        min="0"
                        step="any"
                        value={formData.priceFrom}
                        onChange={handleChange}
                        placeholder="Ej. 45000"
                    />
                </div>
            </fieldset>

            <fieldset className={styles.fieldset}>
                <legend>Galería de fotografías</legend>

                <p className="form-hint">
                    Muestra tu establecimiento y los resultados de tu trabajo.
                    Podrás asociar fotografías a servicios específicos más
                    adelante.
                </p>

                <div className={styles.gallerySection}>
                    <input
                        id="business-images"
                        className={styles.galleryInput}
                        type="file"
                        accept="image/jpeg,image/png,image/webp"
                        multiple
                        onChange={handleImageChange}
                    />

                    <label
                        htmlFor="business-images"
                        className={styles.galleryDropzone}
                    >
                        <strong>Seleccionar fotografías</strong>
                        <small>
                            Formatos JPG, PNG o WebP. Máximo 5 MB por imagen.
                        </small>
                        <small>Puedes seleccionar varias fotografías.</small>
                    </label>

                    {galleryError && (
                        <p className={styles.galleryError} role="alert">
                            {galleryError}
                        </p>
                    )}

                    {selectedImages.length > 0 && (
                        <>
                            <p className="form-hint">
                                Fotografías seleccionadas:{" "}
                                {selectedImages.length}
                            </p>

                            <div className={styles.galleryPreview}>
                                {selectedImages.map((file, index) => (
                                    <div
                                        className={styles.galleryItem}
                                        key={`${file.name}-${file.lastModified}-${index}`}
                                    >
                                        <img
                                            className={styles.galleryImage}
                                            src={URL.createObjectURL(file)}
                                            alt={`Vista previa de ${file.name}`}
                                        />

                                        <span
                                            className={styles.galleryFileName}
                                        >
                                            {file.name}
                                        </span>

                                        <button
                                            className={styles.removeImageButton}
                                            type="button"
                                            onClick={() =>
                                                handleRemoveImage(index)
                                            }
                                            aria-label={`Quitar ${file.name}`}
                                        >
                                            ×
                                        </button>
                                    </div>
                                ))}
                            </div>
                        </>
                    )}
                </div>
            </fieldset>

            <button
                className={`button button-primary`}
                type="submit"
                disabled={
                    isSubmitting ||
                    isLoadingCategories ||
                    categories.length === 0
                }
            >
                {isSubmitting ? "Publicando..." : "Publicar negocio"}
            </button>
        </form>
    );
}
