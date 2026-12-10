import { useEffect, useMemo } from "react";
import { useParams } from "react-router-dom";
import { X, Images, ImagePlus, AlertCircle, CheckCircle2 } from "lucide-react";

import { useBusinessGalleryManager } from "../hooks/useBusinessGalleryManager";

import styles from "./ManageBusinessGalleryPage.module.css";
import gallery from "../components/publish/PublishBusinessGalleryForm.module.css";
import shared from "./BusinessDashboardPage.module.css";

export default function ManageBusinessGalleryPage() {
    const { businessId } = useParams();

    const {
        images,
        selectedImages,
        failedImages,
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

    // Generar vistas previas de los archivos seleccionados.
    const selectedImagePreviews = useMemo(
        () =>
            selectedImages.map((file, index) => ({
                file,
                index,
                url: URL.createObjectURL(file),
                failedImage: failedImages.find(
                    (failed) => failed.file === file,
                ),
            })),
        [selectedImages, failedImages],
    );

    const newImagePreviews = selectedImagePreviews.filter(
        (preview) => !preview.failedImage,
    );

    const failedImagePreviews = selectedImagePreviews.filter(
        (preview) => preview.failedImage,
    );

    // Liberar las URL temporales.
    useEffect(() => {
        return () => {
            selectedImagePreviews.forEach(({ url }) => {
                URL.revokeObjectURL(url);
            });
        };
    }, [selectedImagePreviews]);

    return (
        <main className={styles.galleryManager}>
            {/* ENCABEZADO */}
            <header className={styles.heading}>
                <h1 className={shared.pageTitle}>Galería de fotografías</h1>

                <p className={shared.pageDescription}>
                    Administra las fotografías de tu negocio. Las imágenes
                    asociadas a servicios se gestionarán por separado.
                </p>
            </header>

            {/* MENSAJES GENERALES */}
            {error && (
                <div className={styles.error} role="alert">
                    <AlertCircle size={18} />
                    <p>{error}</p>
                </div>
            )}

            {success && (
                <div className={styles.success} role="status">
                    <CheckCircle2 size={18} />
                    <p>{success}</p>
                </div>
            )}

            {/* 1. FOTOGRAFÍAS PUBLICADAS */}
            <section className={styles.section}>
                <header className={styles.sectionHeader}>
                    <div className={styles.sectionTitleGroup}>
                        <Images size={20} />

                        <div>
                            <h2 className={styles.sectionTitle}>
                                Fotografías actuales
                            </h2>

                            <p className={styles.sectionDescription}>
                                Imágenes publicadas en tu negocio.
                            </p>
                        </div>
                    </div>

                    {!isLoading && (
                        <span className={styles.sectionCount}>
                            {images.length}{" "}
                            {images.length === 1 ? "fotografía" : "fotografías"}
                        </span>
                    )}
                </header>

                {isLoading ? (
                    <p className={styles.emptyState} role="status">
                        Cargando fotografías...
                    </p>
                ) : images.length === 0 ? (
                    <div className={styles.emptyState}>
                        <Images size={30} />

                        <p>Todavía no hay fotografías publicadas.</p>

                        <span>
                            Selecciona imágenes para comenzar a mostrar tu
                            negocio.
                        </span>
                    </div>
                ) : (
                    <div className={gallery.galleryPreview}>
                        {images.map((image) => (
                            <article
                                className={gallery.galleryItem}
                                key={image.id}
                            >
                                <img
                                    className={gallery.galleryImage}
                                    src={image.imageUrl}
                                    alt="Fotografía de la galería del negocio"
                                    loading="lazy"
                                />

                                <button
                                    className={gallery.removeImageButton}
                                    type="button"
                                    onClick={() => handleDeleteImage(image)}
                                    disabled={
                                        isUploading || deletingImageId !== null
                                    }
                                    aria-label="Eliminar fotografía"
                                >
                                    {deletingImageId === image.id ? (
                                        "..."
                                    ) : (
                                        <X size={18} />
                                    )}
                                </button>
                            </article>
                        ))}
                    </div>
                )}
            </section>

            {/* 2. AÑADIR FOTOGRAFÍAS */}
            <section className={styles.section}>
                <header className={styles.sectionHeader}>
                    <div className={styles.sectionTitleGroup}>
                        <ImagePlus size={20} />

                        <div>
                            <h2 className={styles.sectionTitle}>
                                Añadir fotografías
                            </h2>

                            <p className={styles.sectionDescription}>
                                Selecciona las imágenes que deseas publicar.
                            </p>
                        </div>
                    </div>
                </header>

                <div className={gallery.gallerySection}>
                    <input
                        id={`gallery-upload-${businessId}`}
                        className={gallery.galleryInput}
                        type="file"
                        accept="image/jpeg,image/png,image/webp"
                        multiple
                        onChange={handleImageChange}
                        disabled={isUploading || isLoading}
                    />

                    <label
                        htmlFor={`gallery-upload-${businessId}`}
                        className={gallery.galleryDropzone}
                    >
                        <ImagePlus size={30} />

                        <strong>Seleccionar fotografías</strong>

                        <small>
                            Formatos JPG, PNG o WebP. Máximo 5 MB por imagen.
                        </small>

                        <small>Puedes seleccionar varios archivos.</small>
                    </label>
                    {galleryError && failedImagePreviews.length === 0 && (
                        <p className={gallery.galleryError} role="alert">
                            {galleryError}
                        </p>
                    )}
                    {newImagePreviews.length > 0 && (
                        <>
                            <p className={styles.helper}>
                                Fotografías nuevas: {newImagePreviews.length}
                            </p>

                            <div className={gallery.galleryPreview}>
                                {newImagePreviews.map(
                                    ({ file, url, index }) => (
                                        <article
                                            className={gallery.galleryItem}
                                            key={`${file.name}-${file.lastModified}-${index}`}
                                        >
                                            <img
                                                className={gallery.galleryImage}
                                                src={url}
                                                alt={`Vista previa de ${file.name}`}
                                            />

                                            <span
                                                className={
                                                    gallery.galleryFileName
                                                }
                                            >
                                                {file.name}
                                            </span>

                                            <button
                                                className={
                                                    gallery.removeImageButton
                                                }
                                                type="button"
                                                onClick={() =>
                                                    handleRemoveSelectedImage(
                                                        index,
                                                    )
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
                        </>
                    )}
                </div>

                {/* BOTÓN Y PROGRESO */}
                {selectedImages.length > 0 && (
                    <button
                        className={styles.submitButton}
                        type="button"
                        onClick={handleUploadImages}
                        disabled={isUploading}
                    >
                        {isUploading
                            ? "Subiendo fotografías..."
                            : failedImages.length > 0 &&
                                newImagePreviews.length > 0
                              ? "Subir fotos"
                              : failedImages.length > 0
                                ? "Reintentar subida"
                                : `Subir ${selectedImages.length} fotografía(s)`}
                    </button>
                )}

                {isUploading && uploadProgress.total > 0 && (
                    <div className={gallery.uploadPanel} aria-live="polite">
                        <div className={gallery.uploadHeading}>
                            <strong>Progreso de carga</strong>

                            <span>
                                {uploadProgress.uploaded} de{" "}
                                {uploadProgress.total} procesadas
                            </span>
                        </div>

                        <progress
                            className={gallery.uploadProgressBar}
                            value={uploadProgress.uploaded}
                            max={uploadProgress.total}
                        />
                    </div>
                )}
            </section>

            {/* 3. SUBIDAS PENDIENTES */}
            {failedImagePreviews.length > 0 && (
                <section className={styles.pendingSection}>
                    <header className={styles.sectionHeader}>
                        <div className={styles.sectionTitleGroup}>
                            <AlertCircle size={20} />

                            <div>
                                <h2 className={styles.sectionTitle}>
                                    Subidas pendientes
                                </h2>

                                <p className={styles.sectionDescription}>
                                    Algunas fotografías no pudieron publicarse.
                                    Puedes volver a intentarlo.
                                </p>
                            </div>
                        </div>

                        <span className={styles.pendingCount}>
                            {failedImagePreviews.length} pendientes
                        </span>
                    </header>

                    <div className={gallery.galleryPreview}>
                        {failedImagePreviews.map(
                            ({ file, url, index, failedImage }) => (
                                <article
                                    className={gallery.galleryItem}
                                    key={`${file.name}-${file.lastModified}-${index}`}
                                >
                                    <img
                                        className={gallery.galleryImage}
                                        src={url}
                                        alt={`Fotografía pendiente: ${file.name}`}
                                    />

                                    <span className={gallery.galleryFileName}>
                                        {file.name}
                                    </span>

                                    <p className={gallery.galleryError}>
                                        {failedImage.message}
                                    </p>

                                    <button
                                        className={gallery.removeImageButton}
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
                </section>
            )}
        </main>
    );
}
