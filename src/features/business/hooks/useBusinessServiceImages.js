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

    // Consulta las imágenes sin modificar estados.
    const fetchImages = useCallback(async () => {
        const response = await getBusinessServiceImagesRequest(
            businessId,
            offerId,
        );

        return response.data ?? [];
    }, [businessId, offerId]);

    // Carga y actualiza la galería.
    const loadImages = useCallback(async () => {
        if (!businessId || !offerId) {
            requestIdRef.current += 1;
            setImages([]);
            setError("");
            setIsLoading(false);
            return;
        }

        const requestId = ++requestIdRef.current;

        setIsLoading(true);
        setError("");

        try {
            const updatedImages = await fetchImages();

            if (requestId !== requestIdRef.current) return;

            setImages(updatedImages);
        } catch (err) {
            if (requestId !== requestIdRef.current) return;

            setError(err.message || "No fue posible cargar las imágenes.");
        } finally {
            if (requestId === requestIdRef.current) {
                setIsLoading(false);
            }
        }
    }, [businessId, offerId, fetchImages]);

    // =====================================================
    // CARGA AUTOMÁTICA Y LIMPIEZA
    // =====================================================

    useEffect(() => {
        let isActive = true;

        async function loadInitialImages() {
            if (!businessId || !offerId) {
                requestIdRef.current += 1;
                setImages([]);
                setError("");
                setIsLoading(false);
                return;
            }

            const requestId = ++requestIdRef.current;

            try {
                const initialImages = await fetchImages();

                if (!isActive || requestId !== requestIdRef.current) return;

                setImages(initialImages);
                setError("");
            } catch (err) {
                if (!isActive || requestId !== requestIdRef.current) return;

                setError(err.message || "No fue posible cargar las imágenes.");
            } finally {
                if (isActive && requestId === requestIdRef.current) {
                    setIsLoading(false);
                }
            }
        }

        loadInitialImages();

        return () => {
            isActive = false;
            requestIdRef.current += 1;
        };
    }, [businessId, offerId, fetchImages]);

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
