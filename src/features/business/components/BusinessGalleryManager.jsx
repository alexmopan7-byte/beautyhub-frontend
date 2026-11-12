import { useEffect, useMemo } from "react";
import { X } from "lucide-react";

import { useBusinessGalleryManager } from "../hooks/useBusinessGalleryManager";

import styles from "./BusinessForm.module.css";
import shared from "../pages/BusinessDashboard.module.css";

export default function BusinessGalleryManager({ businessId }) {
    const {
        images,
        selectedImages,
        isLoading,
        isUploading,
        deletingImageId,
        error,
        galleryError,
        success,
        uploadProgress,
        handleImageChange,
        handleRemoveSelectedImage,
        handleUploadImages,
        handleDeleteImage,
    } = useBusinessGalleryManager(businessId);

    // Creamos una URL temporal para previsualizar cada archivo seleccionado.
    const selectedImagePreviews = useMemo(
        () =>
            selectedImages.map((file) => ({
                file,
                url: URL.createObjectURL(file),
            })),
        [selectedImages],
    );

    // Liberamos las URL temporales cuando las vistas previas cambian
    // o cuando el componente deja de estar montado.
    useEffect(() => {
        return () => {
            selectedImagePreviews.forEach(({ url }) => {
                URL.revokeObjectURL(url);
            });
        };
    }, [selectedImagePreviews]);

    return (
        <section className={styles.galleryManager}>
            <div className={styles.heading}>
                <h1 className={shared.pageTitle}>Galería de fotografías</h1>
                <p className={shared.pageDescription}>
                    Administra las fotografías de tu negocio. Las imágenes
                    asociadas a servicios se gestionarán por separado.
                </p>
            </div>

            {error && (
                <p className={styles.error} role="alert">
                    {error}
                </p>
            )}

            {success && (
                <p className={styles.success} role="status">
                    {success}
                </p>
            )}

            <section className={styles.fieldset}>
                <h3>Fotografías actuales</h3>

                {isLoading ? (
                    <p role="status">Cargando fotografías...</p>
                ) : images.length === 0 ? (
                    <p>
                        Todavía no hay fotografías en la galería de este
                        negocio.
                    </p>
                ) : (
                    <div className={styles.galleryPreview}>
                        {images.map((image) => (
                            <article
                                className={styles.galleryItem}
                                key={image.id}
                            >
                                <img
                                    className={styles.galleryImage}
                                    src={image.imageUrl}
                                    alt="Fotografía de la galería del negocio"
                                    loading="lazy"
                                />

                                <button
                                    className={styles.removeImageButton}
                                    type="button"
                                    onClick={() => handleDeleteImage(image)}
                                    disabled={
                                        isUploading || deletingImageId !== null
                                    }
                                    aria-label="Eliminar fotografía"
                                >
                                    {deletingImageId === image.id ? "..." : "×"}
                                </button>
                            </article>
                        ))}
                    </div>
                )}
            </section>

            <section className={styles.gallerySection}>
                <h3>Añadir fotografías</h3>

                <input
                    id={`gallery-upload-${businessId}`}
                    className={styles.galleryInput}
                    type="file"
                    accept="image/jpeg,image/png,image/webp"
                    multiple
                    onChange={handleImageChange}
                    disabled={isUploading || isLoading}
                />

                <label
                    htmlFor={`gallery-upload-${businessId}`}
                    className={styles.galleryDropzone}
                >
                    <strong>Seleccionar fotografías</strong>
                    <small>
                        Formatos JPG, PNG o WebP. Máximo 5 MB por imagen.
                    </small>
                    <small>Puedes seleccionar varios archivos.</small>
                </label>

                {galleryError && (
                    <p className={styles.galleryError} role="alert">
                        {galleryError}
                    </p>
                )}

                {selectedImagePreviews.length > 0 && (
                    <>
                        <p className={styles.helper}>
                            Fotografías pendientes:{" "}
                            {selectedImagePreviews.length}
                        </p>

                        <div className={styles.galleryPreview}>
                            {selectedImagePreviews.map(
                                ({ file, url }, index) => (
                                    <article
                                        className={styles.galleryItem}
                                        key={`${file.name}-${file.lastModified}-${index}`}
                                    >
                                        <img
                                            className={styles.galleryImage}
                                            src={url}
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
                                                handleRemoveSelectedImage(index)
                                            }
                                            disabled={isUploading}
                                            aria-label={`Quitar ${file.name}`}
                                        >
                                            <X size={18} />
                                        </button>
                                    </article>
                                ),
                            )}
                        </div>

                        <button
                            className={styles.submitButton}
                            type="button"
                            onClick={handleUploadImages}
                            disabled={isUploading}
                        >
                            {isUploading
                                ? "Subiendo fotografías..."
                                : `Subir ${selectedImages.length} fotografía(s)`}
                        </button>
                    </>
                )}

                {isUploading && uploadProgress.total > 0 && (
                    <div className={styles.uploadPanel} aria-live="polite">
                        <div className={styles.uploadHeading}>
                            <strong>Progreso de carga</strong>
                            <span>
                                {uploadProgress.uploaded} de{" "}
                                {uploadProgress.total} procesadas
                            </span>
                        </div>

                        <progress
                            className={styles.uploadProgressBar}
                            value={uploadProgress.uploaded}
                            max={uploadProgress.total}
                        />
                    </div>
                )}
            </section>
        </section>
    );
}
