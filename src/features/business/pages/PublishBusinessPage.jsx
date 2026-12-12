import { useOutletContext } from "react-router-dom";

import { usePublishBusiness } from "../hooks/usePublishBusiness";

import PublishBusinessForm from "../components/publish/PublishBusinessForm";
import PublishBusinessCategoriesForm from "../components/publish/PublishBusinessCategoriesForm";
import PublishBusinessGalleryForm from "../components/publish/PublishBusinessGalleryForm";

import styles from "./PublishBusinessPage.module.css";
import shared from "./BusinessDashboardPage.module.css";

export default function PublishBusinessPage() {
    const { refreshBusinesses } = useOutletContext();

    const {
        formData,
        categories,
        isLoadingCategories,
        isSubmitting,
        error,
        success,
        selectedImages,
        galleryError,
        handleChange,
        handleCategoryChange,
        handleImageChange,
        handleRemoveImage,
        handleSubmit,
        uploadProgress,
        uploadSummary,
        failedImages,
        handleRetryUploads,
    } = usePublishBusiness(refreshBusinesses);

    return (
        <form
            className={`form ${styles.formContainer}`}
            onSubmit={handleSubmit}
        >
            <div className={styles.heading}>
                <h1 className={shared.pageTitle}>Publicar mi negocio</h1>

                <p className={shared.pageDescription}>
                    Registra tu establecimiento para que los clientes puedan
                    conocer tus servicios.
                </p>
            </div>

            <PublishBusinessForm formData={formData} onChange={handleChange} />

            <PublishBusinessCategoriesForm
                categories={categories}
                isLoadingCategories={isLoadingCategories}
                categoryIds={formData.categoryIds}
                onCategoryChange={handleCategoryChange}
            />

            <PublishBusinessGalleryForm
                isSubmitting={isSubmitting}
                selectedImages={selectedImages}
                galleryError={galleryError}
                handleImageChange={handleImageChange}
                handleRemoveImage={handleRemoveImage}
                uploadProgress={uploadProgress}
                uploadSummary={uploadSummary}
                failedImages={failedImages}
                handleRetryUploads={handleRetryUploads}
            />

            {error && (
                <div className="form-error" role="alert">
                    {error}
                </div>
            )}

            {success && (
                <div className="form-success" role="status">
                    {success}
                </div>
            )}

            <button
                className={`button button-primary ${styles.submitButton}`}
                type="submit"
                disabled={
                    isSubmitting ||
                    isLoadingCategories ||
                    categories.length === 0
                }
            >
                {isSubmitting ? "Publicando..." : "Publicar negocio"}
            </button>
        </form>
    );
}
