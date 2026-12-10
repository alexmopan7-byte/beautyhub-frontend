import styles from "./PublishBusinessGalleryForm.module.css";
import shared from "./PublishBusinessForm.module.css";

export default function PublishBusinessGalleryForm({
    isSubmitting,
    selectedImages,
    galleryError,
    handleImageChange,
    handleRemoveImage,
    uploadProgress,
    uploadSummary,
    failedImages,
    handleRetryUploads,
}) {
    return (
        <>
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

            <fieldset className={shared.fieldset}>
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
        </>
    );
}
