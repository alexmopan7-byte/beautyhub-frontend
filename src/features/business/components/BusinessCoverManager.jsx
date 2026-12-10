import { useRef } from "react";
import { Camera, Pencil, Trash2, Check, X, LoaderCircle } from "lucide-react";

import { useBusinessCoverManager } from "../hooks/useBusinessCoverManager";

import styles from "./BusinessCoverManager.module.css";

export default function BusinessCoverManager({ business }) {
    const fileInputRef = useRef(null);

    const {
        photoUrl,
        previewUrl,
        selectedImage,
        isUploading,
        isDeleting,
        error,
        success,
        handleImageChange,
        handleUploadCover,
        handleDeleteCover,
        clearPreview,
    } = useBusinessCoverManager(business);

    const currentImage = previewUrl || photoUrl;
    const isBusy = isUploading || isDeleting;

    function openFileSelector() {
        if (isBusy) return;

        fileInputRef.current?.click();
    }

    return (
        <section className={styles.coverManager}>
            <div className={styles.coverImage}>
                {currentImage ? (
                    <img
                        src={currentImage}
                        alt={`Foto principal de ${business.name}`}
                    />
                ) : (
                    <div className={styles.emptyCover}>
                        <Camera size={30} aria-hidden="true" />
                        <span>Agrega una foto principal</span>
                    </div>
                )}

                {!selectedImage ? (
                    <div className={styles.controls}>
                        <button
                            type="button"
                            className={styles.iconButton}
                            onClick={openFileSelector}
                            disabled={isBusy}
                            aria-label={
                                photoUrl ? "Cambiar portada" : "Agregar portada"
                            }
                            title={
                                photoUrl ? "Cambiar portada" : "Agregar portada"
                            }
                        >
                            {photoUrl ? (
                                <Pencil size={17} aria-hidden="true" />
                            ) : (
                                <Camera size={18} aria-hidden="true" />
                            )}
                            <span>
                                {photoUrl
                                    ? "Cambiar portada"
                                    : "Agregar portada"}
                            </span>
                        </button>

                        {photoUrl && (
                            <button
                                type="button"
                                className={`${styles.iconButton} ${styles.deleteButton}`}
                                onClick={handleDeleteCover}
                                disabled={isBusy}
                                aria-label="Eliminar portada"
                                title="Eliminar portada"
                            >
                                {isDeleting ? (
                                    <LoaderCircle
                                        size={17}
                                        className={styles.spinner}
                                        aria-hidden="true"
                                    />
                                ) : (
                                    <Trash2 size={17} aria-hidden="true" />
                                )}
                                <span>Eliminar portada</span>
                            </button>
                        )}
                    </div>
                ) : (
                    <div className={styles.previewActions}>
                        <button
                            type="button"
                            className={styles.saveButton}
                            onClick={handleUploadCover}
                            disabled={isBusy}
                        >
                            {isUploading ? (
                                <LoaderCircle
                                    size={16}
                                    className={styles.spinner}
                                    aria-hidden="true"
                                />
                            ) : (
                                <Check size={16} aria-hidden="true" />
                            )}
                            {isUploading ? "Guardando..." : "Guardar"}
                        </button>

                        <button
                            type="button"
                            className={styles.cancelButton}
                            onClick={clearPreview}
                            disabled={isBusy}
                        >
                            <X size={16} aria-hidden="true" />
                            Cancelar
                        </button>
                    </div>
                )}
            </div>

            <input
                ref={fileInputRef}
                type="file"
                accept="image/jpeg,image/png,image/webp"
                className={styles.fileInput}
                onChange={handleImageChange}
                disabled={isBusy}
                aria-label="Seleccionar foto principal"
            />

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
        </section>
    );
}
