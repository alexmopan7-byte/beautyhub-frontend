import { useRef, useState } from "react";
import { ImagePlus, Trash2, Upload } from "lucide-react";

import { useBusinessServiceImages } from "../hooks/useBusinessServiceImages";
import styles from "./BusinessServiceImageManager.module.css";

const MAX_FILE_SIZE = 5 * 1024 * 1024;
const ALLOWED_TYPES = ["image/jpeg", "image/png", "image/webp"];

export default function BusinessServiceImageManager({
    businessId,
    offerId,
    option = null,
}) {
    const {
        images,
        isLoading,
        isUploading,
        deletingImageId,
        error,
        uploadImage,
        deleteImage,
    } = useBusinessServiceImages(businessId, offerId);

    const [selectedFile, setSelectedFile] = useState(null);
    const [description, setDescription] = useState("");
    const [formError, setFormError] = useState("");
    const [successMessage, setSuccessMessage] = useState("");

    const fileInputRef = useRef(null);

    const isOptionGallery = Boolean(option?.id);

    // Filtrar las imágenes correspondientes a esta galería.
    const galleryImages = images.filter((image) => {
        if (isOptionGallery) {
            return image.businessServiceOptionId === option.id;
        }

        return !image.businessServiceOptionId;
    });

    function resetForm() {
        setSelectedFile(null);
        setDescription("");

        if (fileInputRef.current) {
            fileInputRef.current.value = "";
        }
    }

    function handleFileChange(event) {
        const file = event.target.files?.[0];

        setFormError("");
        setSuccessMessage("");
        setSelectedFile(null);

        if (!file) return;

        if (!ALLOWED_TYPES.includes(file.type)) {
            setFormError("Selecciona una imagen JPG, PNG o WEBP.");
            event.target.value = "";
            return;
        }

        if (file.size > MAX_FILE_SIZE) {
            setFormError("La imagen no puede superar los 5 MB.");
            event.target.value = "";
            return;
        }

        setSelectedFile(file);
    }

    async function handleSubmit(event) {
        event.preventDefault();

        setFormError("");
        setSuccessMessage("");

        if (!selectedFile) {
            setFormError("Debes seleccionar una imagen.");
            return;
        }

        try {
            await uploadImage({
                image: selectedFile,
                optionId: option?.id || null,
                description: description.trim(),
                altText:
                    description.trim() ||
                    (isOptionGallery
                        ? `Imagen de ${option.name}`
                        : "Imagen del portafolio del servicio"),
            });

            resetForm();

            setSuccessMessage("La imagen se ha subido correctamente.");
        } catch (err) {
            setFormError(err.message || "No fue posible subir la imagen.");
        }
    }

    async function handleDelete(imageId) {
        const confirmed = window.confirm(
            "¿Estás seguro de que deseas eliminar esta imagen?",
        );

        if (!confirmed) return;

        setFormError("");
        setSuccessMessage("");

        try {
            await deleteImage(imageId);

            setSuccessMessage("La imagen se ha eliminado correctamente.");
        } catch (err) {
            setFormError(err.message || "No fue posible eliminar la imagen.");
        }
    }

    return (
        <section className={styles.manager}>
            <header className={styles.header}></header>

            <form className={styles.form} onSubmit={handleSubmit}>
                <h3>Agregar imagen</h3>

                <div className={styles.field}>
                    <label
                        htmlFor={`service-image-${option?.id || "portfolio"}`}
                    >
                        Seleccionar imagen
                    </label>

                    <input
                        ref={fileInputRef}
                        id={`service-image-${option?.id || "portfolio"}`}
                        type="file"
                        accept="image/jpeg,image/png,image/webp"
                        onChange={handleFileChange}
                        disabled={isUploading}
                    />

                    <small>
                        Formatos JPG, PNG o WEBP. Tamaño máximo: 5 MB.
                    </small>

                    {selectedFile && (
                        <span className={styles.fileName}>
                            {selectedFile.name}
                        </span>
                    )}
                </div>

                <div className={styles.field}>
                    <label
                        htmlFor={`service-description-${option?.id || "portfolio"}`}
                    >
                        Descripción de la imagen (opcional)
                    </label>

                    <textarea
                        id={`service-description-${option?.id || "portfolio"}`}
                        value={description}
                        onChange={(event) => setDescription(event.target.value)}
                        placeholder="Describe brevemente el trabajo o resultado mostrado."
                        maxLength={1000}
                        disabled={isUploading}
                    />
                </div>

                {formError && (
                    <p className={styles.error} role="alert">
                        {formError}
                    </p>
                )}

                {error && (
                    <p className={styles.error} role="alert">
                        {error}
                    </p>
                )}

                {successMessage && (
                    <p className={styles.success} role="status">
                        {successMessage}
                    </p>
                )}

                <button
                    type="submit"
                    className={styles.submitButton}
                    disabled={isUploading || !selectedFile}
                >
                    <Upload size={17} />

                    {isUploading ? "Subiendo imagen..." : "Subir imagen"}
                </button>
            </form>

            <div className={styles.gallery}>
                <h3>Imágenes publicadas ({galleryImages.length})</h3>

                {isLoading ? (
                    <div className={styles.emptyState}>
                        <p>Cargando imágenes...</p>
                    </div>
                ) : galleryImages.length === 0 ? (
                    <div className={styles.emptyState}>
                        <ImagePlus size={32} />

                        <p>Todavía no hay imágenes en esta galería.</p>
                    </div>
                ) : (
                    <div className={styles.imageGrid}>
                        {galleryImages.map((image) => (
                            <article
                                key={image.id}
                                className={styles.imageCard}
                            >
                                <img
                                    src={image.imageUrl}
                                    alt={image.altText || "Imagen del servicio"}
                                    loading="lazy"
                                />

                                <div className={styles.imageInfo}>
                                    <span className={styles.imageType}>
                                        {isOptionGallery
                                            ? "Alternativa comercial"
                                            : "Portafolio"}
                                    </span>

                                    {image.description && (
                                        <p>{image.description}</p>
                                    )}

                                    <button
                                        type="button"
                                        className={styles.deleteButton}
                                        onClick={() => handleDelete(image.id)}
                                        disabled={deletingImageId === image.id}
                                    >
                                        <Trash2 size={15} />

                                        {deletingImageId === image.id
                                            ? "Eliminando..."
                                            : "Eliminar imagen"}
                                    </button>
                                </div>
                            </article>
                        ))}
                    </div>
                )}
            </div>
        </section>
    );
}
