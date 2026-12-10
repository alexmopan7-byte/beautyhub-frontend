import { useParams } from "react-router-dom";

import { useEditBusiness } from "../hooks/useEditBusiness";

import PublishBusinessForm from "../components/publish/PublishBusinessForm";
import PublishBusinessCategoriesForm from "../components/publish/PublishBusinessCategoriesForm";

import dashboard from "./BusinessDashboardPage.module.css";

export default function EditBusinessPage() {
    const { businessId } = useParams();

    const {
        formData,
        categories,
        isLoading,
        isSubmitting,
        error,
        success,
        handleChange,
        handleCategoryChange,
        handleSubmit,
    } = useEditBusiness(businessId);

    if (isLoading) {
        return <p className="form-hint">Cargando información del negocio...</p>;
    }

    return (
        <form className="form" onSubmit={handleSubmit}>
            <div>
                <h1 className={dashboard.pageTitle}>Editar mi negocio</h1>

                <p className={dashboard.pageDescription}>
                    Actualiza la información de tu establecimiento en BeautyHub.
                </p>
            </div>

            {error && (
                <p className="form-error" role="alert">
                    {error}
                </p>
            )}

            {success && (
                <p className="form-success" role="status">
                    {success}
                </p>
            )}

            <PublishBusinessForm formData={formData} onChange={handleChange} />

            <PublishBusinessCategoriesForm
                categories={categories}
                isLoadingCategories={false}
                categoryIds={formData.categoryIds}
                onCategoryChange={handleCategoryChange}
                maxCategories={5}
                description="Selecciona entre 1 y 5 categorías. *"
            />

            <button
                className="button button-primary"
                type="submit"
                disabled={isSubmitting || categories.length === 0}
            >
                {isSubmitting ? "Guardando cambios..." : "Guardar cambios"}
            </button>
        </form>
    );
}
