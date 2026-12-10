import { useEffect, useRef, useState } from "react";

import {
    uploadBusinessCoverRequest,
    deleteBusinessCoverRequest,
} from "../../../api/businessApi";

const ALLOWED_TYPES = ["image/jpeg", "image/png", "image/webp"];
const MAX_IMAGE_SIZE = 5 * 1024 * 1024;

export function useBusinessCoverManager(business) {
    const [photoUrl, setPhotoUrl] = useState(business?.photoUrl || null);
    const [previewUrl, setPreviewUrl] = useState(null);
    const [selectedImage, setSelectedImage] = useState(null);

    const [isUploading, setIsUploading] = useState(false);
    const [isDeleting, setIsDeleting] = useState(false);

    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    const previewRef = useRef(null);

    // Sincronizar la portada cuando cambie el negocio recibido.
    useEffect(() => {
        setPhotoUrl(business?.photoUrl || null);
    }, [business?.id, business?.photoUrl]);

    // Liberar la URL temporal de la vista previa.
    useEffect(() => {
        return () => {
            if (previewRef.current) {
                URL.revokeObjectURL(previewRef.current);
            }
        };
    }, []);

    // Liberar la vista previa anterior.
    function clearPreview() {
        if (previewRef.current) {
            URL.revokeObjectURL(previewRef.current);
            previewRef.current = null;
        }

        setPreviewUrl(null);
        setSelectedImage(null);
    }

    // Seleccionar y validar la portada.
    function handleImageChange(event) {
        const file = event.target.files?.[0];

        // Permitir volver a seleccionar el mismo archivo.
        event.target.value = "";

        if (!file) return;

        setError("");
        setSuccess("");

        if (!ALLOWED_TYPES.includes(file.type)) {
            setError("Solo se permiten imágenes JPG, PNG o WebP.");
            return;
        }

        if (file.size > MAX_IMAGE_SIZE) {
            setError("La imagen supera el límite permitido de 5 MB.");
            return;
        }

        clearPreview();

        const newPreviewUrl = URL.createObjectURL(file);

        previewRef.current = newPreviewUrl;

        setSelectedImage(file);
        setPreviewUrl(newPreviewUrl);
    }

    // Subir o reemplazar la portada.
    async function handleUploadCover() {
        if (!business?.id || !selectedImage || isUploading || isDeleting) {
            return;
        }

        setIsUploading(true);
        setError("");
        setSuccess("");

        try {
            const response = await uploadBusinessCoverRequest(
                business.id,
                selectedImage,
            );

            if (!response.success || !response.data?.photoUrl) {
                throw new Error(
                    response.message || "No fue posible actualizar la portada.",
                );
            }

            setPhotoUrl(response.data.photoUrl);
            clearPreview();

            setSuccess(
                response.message || "La portada se actualizó correctamente.",
            );
        } catch (err) {
            setError(err.message || "No fue posible subir la portada.");
        } finally {
            setIsUploading(false);
        }
    }

    // Eliminar la portada actual.
    async function handleDeleteCover() {
        if (!business?.id || !photoUrl || isUploading || isDeleting) {
            return;
        }

        const confirmed = window.confirm(
            "¿Seguro que deseas eliminar la foto principal de este negocio?",
        );

        if (!confirmed) return;

        setIsDeleting(true);
        setError("");
        setSuccess("");

        try {
            const response = await deleteBusinessCoverRequest(business.id);

            if (!response.success) {
                throw new Error(
                    response.message || "No fue posible eliminar la portada.",
                );
            }

            setPhotoUrl(null);
            clearPreview();

            setSuccess(
                response.message || "La portada se eliminó correctamente.",
            );
        } catch (err) {
            setError(err.message || "No fue posible eliminar la portada.");
        } finally {
            setIsDeleting(false);
        }
    }

    return {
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
    };
}
