import { useCallback, useEffect, useState } from "react";

import {
    getBusinessCategoriesRequest,
    getBusinessByIdRequest,
    updateBusinessRequest,
} from "../../../api/businessApi";

const initialFormData = {
    name: "",
    description: "",
    city: "",
    zone: "",
    address: "",
    phone: "",
    categoryIds: [],
};

export function useEditBusiness(businessId, refreshBusinesses) {
    const [formData, setFormData] = useState(initialFormData);
    const [categories, setCategories] = useState([]);
    const [isLoading, setIsLoading] = useState(Boolean(businessId));
    const [error, setError] = useState(
        businessId ? "" : "No se proporcionó el identificador del negocio.",
    );
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [success, setSuccess] = useState("");

    useEffect(() => {
        let isMounted = true;

        async function loadData() {
            setIsLoading(true);
            setError("");

            try {
                const [categoriesResponse, businessResponse] =
                    await Promise.all([
                        getBusinessCategoriesRequest(),
                        getBusinessByIdRequest(businessId),
                    ]);

                const business = businessResponse.data;

                if (!business || !Array.isArray(business.categoryIds)) {
                    throw new Error(
                        "No fue posible cargar los datos del negocio.",
                    );
                }

                if (isMounted) {
                    setCategories(categoriesResponse.data);

                    setFormData({
                        name: business.name ?? "",
                        description: business.description ?? "",
                        city: business.city ?? "",
                        zone: business.zone ?? "",
                        address: business.address ?? "",
                        phone: business.phone ?? "",
                        categoryIds: business.categoryIds,
                    });
                }
            } catch (err) {
                if (isMounted) {
                    setError(
                        err.message || "No fue posible cargar el negocio.",
                    );
                }
            } finally {
                if (isMounted) {
                    setIsLoading(false);
                }
            }
        }

        if (businessId) {
            loadData();
        }

        return () => {
            isMounted = false;
        };
    }, [businessId]);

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
                ? previous.categoryIds.includes(categoryId)
                    ? previous.categoryIds
                    : [...previous.categoryIds, categoryId]
                : previous.categoryIds.filter((id) => id !== categoryId);

            return { ...previous, categoryIds };
        });
    }, []);

    const handleSubmit = async (event) => {
        event.preventDefault();

        setError("");
        setSuccess("");

        if (formData.categoryIds.length === 0) {
            setError("Selecciona al menos una categoría.");
            return;
        }

        if (formData.categoryIds.length > 5) {
            setError("Puedes seleccionar máximo 5 categorías.");
            return;
        }

        const businessData = {
            name: formData.name.trim(),
            description: formData.description.trim(),
            city: formData.city.trim(),
            zone: formData.zone.trim(),
            address: formData.address.trim(),
            phone: formData.phone.trim(),
            categoryIds: formData.categoryIds,
        };

        setIsSubmitting(true);

        try {
            const response = await updateBusinessRequest(
                businessId,
                businessData,
            );

            setSuccess(
                response.message || "El negocio se actualizó correctamente.",
            );

            await refreshBusinesses?.();
        } catch (err) {
            setError(err.message || "No fue posible actualizar el negocio.");
        } finally {
            setIsSubmitting(false);
        }
    };

    return {
        formData,
        categories,
        isLoading,
        isSubmitting,
        error,
        success,
        handleChange,
        handleCategoryChange,
        handleSubmit,
    };
}
