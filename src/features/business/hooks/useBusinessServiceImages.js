import { useCallback, useEffect, useRef, useState } from "react";

import {
    getBusinessServiceImagesRequest,
    uploadBusinessServiceImageRequest,
    deleteBusinessServiceImageRequest,
} from "../api/businessServiceImageApi";

export function useBusinessServiceImages(businessId, offerId) {
    const [images, setImages] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [isUploading, setIsUploading] = useState(false);
    const [deletingImageId, setDeletingImageId] = useState(null);
    const [error, setError] = useState("");

    // Identifica la solicitud de carga más reciente.
    const requestIdRef = useRef(0);

    // =====================================================
    // CARGAR IMÁGENES
    // =====================================================

    const loadImages = useCallback(async () => {
        // Invalida cualquier solicitud anterior si faltan identificadores.
        if (!businessId || !offerId) {
            requestIdRef.current += 1;

            setImages([]);
            setError("");
            setIsLoading(false);

            return;
        }

        // Cada solicitud obtiene un identificador único.
        const requestId = ++requestIdRef.current;

        setIsLoading(true);
        setError("");

        try {
            const response = await getBusinessServiceImagesRequest(
                businessId,
                offerId,
            );

            // Evita actualizar el estado con respuestas antiguas.
            if (requestId !== requestIdRef.current) return;

            setImages(response.data || []);
        } catch (err) {
            if (requestId !== requestIdRef.current) return;

            setError(err.message || "No fue posible cargar las imágenes.");
        } finally {
            // Solo la solicitud vigente puede finalizar la carga.
            if (requestId === requestIdRef.current) {
                setIsLoading(false);
            }
        }
    }, [businessId, offerId]);

    // =====================================================
    // CARGA AUTOMÁTICA Y LIMPIEZA
    // =====================================================

    useEffect(() => {
        loadImages();

        return () => {
            // Invalida solicitudes pendientes al cambiar de oferta
            // o desmontar el componente.
            requestIdRef.current += 1;
        };
    }, [loadImages]);

    // =====================================================
    // SUBIR IMAGEN
    // =====================================================

    const uploadImage = async (imageData) => {
        setIsUploading(true);
        setError("");

        try {
            await uploadBusinessServiceImageRequest(
                businessId,
                offerId,
                imageData,
            );

            await loadImages();
        } catch (err) {
            throw err;
        } finally {
            setIsUploading(false);
        }
    };

    // =====================================================
    // ELIMINAR IMAGEN
    // =====================================================

    const deleteImage = async (imageId) => {
        setDeletingImageId(imageId);
        setError("");

        try {
            await deleteBusinessServiceImageRequest(
                businessId,
                offerId,
                imageId,
            );

            await loadImages();
        } catch (err) {
            throw err;
        } finally {
            setDeletingImageId(null);
        }
    };

    return {
        images,
        isLoading,
        isUploading,
        deletingImageId,
        error,
        loadImages,
        uploadImage,
        deleteImage,
    };
}
