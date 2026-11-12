import { useCallback, useEffect, useState } from "react";

import {
    getBusinessCategoriesRequest,
    publishBusinessRequest,
    uploadBusinessImageRequest,
} from "../../../api/businessApi";

const initialFormData = {
    name: "",
    description: "",
    city: "Cali",
    zone: "",
    address: "",
    phone: "",
    priceFrom: "",
    featuredService: "",
    categoryIds: [],
};

export function usePublishBusiness() {
    const [formData, setFormData] = useState(initialFormData);
    const [categories, setCategories] = useState([]);
    const [isLoadingCategories, setIsLoadingCategories] = useState(true);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");
    const [publishedBusiness, setPublishedBusiness] = useState(null);
    const [selectedImages, setSelectedImages] = useState([]);
    const [galleryError, setGalleryError] = useState("");
    const [uploadProgress, setUploadProgress] = useState({
        uploaded: 0,
        total: 0,
    });
    const [uploadSummary, setUploadSummary] = useState(null);
    const [failedImages, setFailedImages] = useState([]);

    useEffect(() => {
        let isMounted = true;

        async function loadCategories() {
            try {
                const response = await getBusinessCategoriesRequest();

                if (isMounted) {
                    setCategories(response.data);
                }
            } catch (err) {
                if (isMounted) {
                    setError(err.message);
                }
            } finally {
                if (isMounted) {
                    setIsLoadingCategories(false);
                }
            }
        }

        loadCategories();

        return () => {
            isMounted = false;
        };
    }, []);

    const handleChange = useCallback((event) => {
        const { name, value } = event.target;

        setFormData((previous) => ({
            ...previous,
            [name]: value,
        }));
    }, []);

    const handleCategoryChange = useCallback((categoryId, checked) => {
        setFormData((previous) => {
            const categoryIds = checked
                ? [...previous.categoryIds, categoryId]
                : previous.categoryIds.filter((id) => id !== categoryId);

            return { ...previous, categoryIds };
        });
    }, []);

    const handleImageChange = useCallback((event) => {
        const files = Array.from(event.target.files || []);

        setGalleryError("");

        const allowedTypes = ["image/jpeg", "image/png", "image/webp"];

        const maxSize = 5 * 1024 * 1024;

        const validImages = [];

        for (const file of files) {
            if (!allowedTypes.includes(file.type)) {
                setGalleryError("Solo se permiten imágenes JPG, PNG o WebP.");
                continue;
            }

            if (file.size > maxSize) {
                setGalleryError(`${file.name} supera el límite de 5 MB.`);
                continue;
            }

            validImages.push(file);
        }

        setSelectedImages((previous) => [...previous, ...validImages]);

        // Permite volver a seleccionar el mismo archivo.
        event.target.value = "";
    }, []);

    const handleRemoveImage = useCallback((imageIndex) => {
        setSelectedImages((previous) =>
            previous.filter((_, index) => index !== imageIndex),
        );

        setGalleryError("");
    }, []);

    const handleRetryUploads = useCallback(async () => {
        if (!publishedBusiness?.id || failedImages.length === 0) {
            return;
        }

        setError("");
        setSuccess("");

        const imagesToRetry = [...failedImages];
        const totalImages = imagesToRetry.length;
        const newResults = [];
        const stillFailed = [];

        setIsSubmitting(true);
        setUploadProgress({
            uploaded: 0,
            total: totalImages,
        });

        try {
            for (let index = 0; index < totalImages; index++) {
                const item = imagesToRetry[index];

                try {
                    await uploadBusinessImageRequest(
                        publishedBusiness.id,
                        item.file,
                    );

                    newResults.push({
                        fileName: item.file.name,
                        success: true,
                    });
                } catch (uploadError) {
                    const failedItem = {
                        file: item.file,
                        message: uploadError.message,
                    };

                    stillFailed.push(failedItem);

                    newResults.push({
                        fileName: item.file.name,
                        success: false,
                        message: uploadError.message,
                    });
                }

                setUploadProgress({
                    uploaded: index + 1,
                    total: totalImages,
                });
            }

            setFailedImages(stillFailed);
            setSelectedImages(stillFailed.map((item) => item.file));

            setUploadSummary((previous) => {
                const previousResults = previous?.results || [];

                const updatedResults = previousResults.map((result) => {
                    const retriedResult = newResults.find(
                        (item) => item.fileName === result.fileName,
                    );

                    return retriedResult || result;
                });

                const uploaded = updatedResults.filter(
                    (item) => item.success,
                ).length;

                return {
                    uploaded,
                    failed: updatedResults.length - uploaded,
                    results: updatedResults,
                };
            });

            if (stillFailed.length === 0) {
                setSuccess("Todas las fotografías se subieron correctamente.");
                setSelectedImages([]);
                setPublishedBusiness(null);
            } else {
                setSuccess(
                    `${stillFailed.length} fotografías siguen pendientes. Puedes volver a intentarlo.`,
                );
            }
        } finally {
            setIsSubmitting(false);
        }
    }, [publishedBusiness, failedImages]);

    const handleSubmit = async (event) => {
        event.preventDefault();

        setError("");
        setSuccess("");

        if (formData.categoryIds.length === 0) {
            setError("Selecciona al menos una categoría.");
            return;
        }

        const priceFrom =
            formData.priceFrom.trim() === ""
                ? null
                : Number(formData.priceFrom);

        if (
            priceFrom !== null &&
            (!Number.isFinite(priceFrom) || priceFrom < 0)
        ) {
            setError("Introduce un precio válido igual o mayor que cero.");
            return;
        }

        const businessData = {
            name: formData.name.trim(),
            description: formData.description.trim(),
            city: formData.city.trim(),
            zone: formData.zone.trim(),
            address: formData.address.trim(),
            phone: formData.phone.trim(),
            priceFrom,
            featuredService: formData.featuredService.trim(),
            categoryIds: formData.categoryIds,
        };

        setIsSubmitting(true);

        try {
            const response = await publishBusinessRequest(businessData);

            const business = response.data;

            setPublishedBusiness(business);

            const imagesToUpload = [...selectedImages];
            const totalImages = imagesToUpload.length;

            setUploadProgress({
                uploaded: 0,
                total: totalImages,
            });

            const results = [];
            const failed = [];

            for (let index = 0; index < totalImages; index++) {
                const file = imagesToUpload[index];

                try {
                    await uploadBusinessImageRequest(business.id, file);

                    results.push({
                        fileName: file.name,
                        success: true,
                    });
                } catch (uploadError) {
                    results.push({
                        fileName: file.name,
                        success: false,
                        message: uploadError.message,
                    });

                    failed.push({
                        file,
                        message: uploadError.message,
                    });
                }

                setUploadProgress({
                    uploaded: index + 1,
                    total: totalImages,
                });
            }

            const uploaded = results.filter((item) => item.success).length;

            setFailedImages(failed);
            setSelectedImages(failed.map((item) => item.file));

            setUploadSummary({
                uploaded,
                failed: failed.length,
                results,
            });

            if (failed.length === 0) {
                setSuccess(
                    totalImages === 0
                        ? "Tu negocio se publicó correctamente."
                        : `Tu negocio y sus ${uploaded} fotografías se publicaron correctamente.`,
                );

                setSelectedImages([]);
                setPublishedBusiness(null);
            } else {
                setSuccess(
                    `El negocio se publicó. ${uploaded} fotografías se subieron correctamente y ${failed.length} necesitan reintentarse.`,
                );
            }

            setFormData(initialFormData);
        } catch (err) {
            setError(err.message || "No fue posible publicar el negocio.");
        } finally {
            setIsSubmitting(false);
        }
    };

    return {
        formData,
        categories,
        isLoadingCategories,
        isSubmitting,
        error,
        success,
        publishedBusiness,
        handleChange,
        handleCategoryChange,
        handleSubmit,
        selectedImages,
        galleryError,
        handleImageChange,
        handleRemoveImage,
        uploadProgress,
        uploadSummary,
        handleRetryUploads,
        failedImages,
    };
}
