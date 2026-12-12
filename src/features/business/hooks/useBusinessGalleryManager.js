import { useCallback, useEffect, useState } from "react";

import {
    getBusinessImagesRequest,
    uploadBusinessImageRequest,
    deleteBusinessImageRequest,
} from "../../../api/businessApi";

const ALLOWED_TYPES = ["image/jpeg", "image/png", "image/webp"];
const MAX_IMAGE_SIZE = 5 * 1024 * 1024;

export function useBusinessGalleryManager(businessId) {
    const [images, setImages] = useState([]);
    const [selectedImages, setSelectedImages] = useState([]);
    const [failedImages, setFailedImages] = useState([]);
    const [isLoading, setIsLoading] = useState(Boolean(businessId));
    const [isUploading, setIsUploading] = useState(false);
    const [deletingImageId, setDeletingImageId] = useState(null);
    const [error, setError] = useState(
        businessId ? "" : "No se indicó el negocio que deseas administrar.",
    );
    const [galleryError, setGalleryError] = useState("");
    const [success, setSuccess] = useState("");
    const [uploadProgress, setUploadProgress] = useState({
        uploaded: 0,
        total: 0,
    });

    // Cargar las fotografías que ya están guardadas.
    // Consultar las fotografías guardadas del negocio.
    const fetchImages = useCallback(async () => {
        if (!businessId) return [];

        const response = await getBusinessImagesRequest(businessId);

        return response.data ?? [];
    }, [businessId]);

    // Actualizar la galería después de una subida.
    const loadImages = useCallback(async () => {
        if (!businessId) return;

        try {
            const updatedImages = await fetchImages();

            setImages(updatedImages);
            setError("");
        } catch (err) {
            setError(
                err.message || "No fue posible cargar la galería del negocio.",
            );
        } finally {
            setIsLoading(false);
        }
    }, [businessId, fetchImages]);

    // Cargar las fotografías al entrar o cambiar de negocio.
    useEffect(() => {
        let isActive = true;

        async function loadInitialImages() {
            if (!businessId) return;

            try {
                const initialImages = await fetchImages();

                if (!isActive) return;

                setImages(initialImages);
                setError("");
            } catch (err) {
                if (!isActive) return;

                setError(
                    err.message ||
                        "No fue posible cargar la galería del negocio.",
                );
            } finally {
                if (isActive) {
                    setIsLoading(false);
                }
            }
        }

        loadInitialImages();

        return () => {
            isActive = false;
        };
    }, [businessId, fetchImages]);

    // Validar las fotografías seleccionadas.
    const handleImageChange = useCallback((event) => {
        const files = Array.from(event.target.files || []);
        const validImages = [];
        const errors = [];

        for (const file of files) {
            if (!ALLOWED_TYPES.includes(file.type)) {
                errors.push(
                    `${file.name}: solo se permiten imágenes JPG, PNG o WebP.`,
                );
                continue;
            }

            if (file.size > MAX_IMAGE_SIZE) {
                errors.push(`${file.name}: supera el límite de 5 MB.`);
                continue;
            }

            validImages.push(file);
        }

        setSelectedImages((previous) => [...previous, ...validImages]);
        setGalleryError(errors.join(" "));
        setError("");
        setSuccess("");

        // Permite seleccionar de nuevo el mismo archivo.
        event.target.value = "";
    }, []);

    // Quitar una fotografía que todavía no se ha subido.
    const handleRemoveSelectedImage = useCallback((indexToRemove) => {
        setSelectedImages((previous) =>
            previous.filter((_, index) => index !== indexToRemove),
        );

        setGalleryError("");
    }, []);

    // Subir las fotografías seleccionadas una por una.
    const handleUploadImages = useCallback(async () => {
        if (!businessId || selectedImages.length === 0 || isUploading) {
            return;
        }

        setIsUploading(true);
        setError("");
        setGalleryError("");
        setSuccess("");

        const imagesToUpload = [...selectedImages];
        const uploadFailures = [];
        let uploadedCount = 0;

        setUploadProgress({
            uploaded: 0,
            total: imagesToUpload.length,
        });

        try {
            for (let index = 0; index < imagesToUpload.length; index++) {
                const file = imagesToUpload[index];

                try {
                    await uploadBusinessImageRequest(businessId, file);
                    uploadedCount++;
                } catch (err) {
                    uploadFailures.push({
                        file,
                        message:
                            err.message || "No fue posible subir esta imagen.",
                    });
                }

                setUploadProgress({
                    uploaded: index + 1,
                    total: imagesToUpload.length,
                });
            }

            // Conservar únicamente las fotografías que fallaron.
            setSelectedImages(uploadFailures.map((item) => item.file));
            setFailedImages(uploadFailures);
            if (uploadedCount > 0) {
                await loadImages();
            }

            if (uploadFailures.length === 0) {
                setSuccess(
                    `Se subieron correctamente ${uploadedCount} fotografías.`,
                );
            } else {
                setGalleryError(
                    `${uploadedCount} fotografías subidas correctamente. ` +
                        `${uploadFailures.length} no se pudieron subir: ` +
                        uploadFailures
                            .map((item) => `${item.file.name}: ${item.message}`)
                            .join(" "),
                );
            }
        } finally {
            setIsUploading(false);
        }
    }, [businessId, selectedImages, isUploading, loadImages]);

    // Eliminar una fotografía existente.
    const handleDeleteImage = useCallback(
        async (image) => {
            if (!businessId || !image?.id || deletingImageId) {
                return;
            }

            const confirmed = window.confirm(
                "¿Seguro que deseas eliminar esta fotografía de la galería?",
            );

            if (!confirmed) {
                return;
            }

            setDeletingImageId(image.id);
            setError("");
            setSuccess("");

            try {
                await deleteBusinessImageRequest(businessId, image.id);

                setImages((previous) =>
                    previous.filter((item) => item.id !== image.id),
                );

                setSuccess("La fotografía se eliminó correctamente.");
            } catch (err) {
                setError(
                    err.message || "No fue posible eliminar la fotografía.",
                );
            } finally {
                setDeletingImageId(null);
            }
        },
        [businessId, deletingImageId],
    );

    return {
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
        loadImages,
        failedImages,
    };
}
