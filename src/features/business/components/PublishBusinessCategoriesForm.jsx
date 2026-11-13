import styles from "./PublishBusinessCategoriesForm.module.css";
import shared from "./PublishBusinessForm.module.css";

export default function PublishBusinessCategoriesForm({
    categories,
    isLoadingCategories,
    categoryIds,
    onCategoryChange,
    maxCategories = null,
    description = "Selecciona las categorías que describen tu negocio. *",
}) {
    return (
        <fieldset className={shared.fieldset}>
            <legend>Servicios y categorías</legend>

            <p className="form-hint">{description}</p>

            {isLoadingCategories ? (
                <p className="form-hint">Cargando categorías...</p>
            ) : categories.length === 0 ? (
                <p className="form-hint">
                    No hay categorías disponibles. Inténtalo más tarde.
                </p>
            ) : (
                <div className={styles.categoryList}>
                    {categories.map((category) => {
                        const isSelected = categoryIds.includes(category.id);

                        const isLimitReached =
                            maxCategories !== null &&
                            categoryIds.length >= maxCategories;

                        return (
                            <label
                                key={category.id}
                                className={styles.category}
                            >
                                <input
                                    type="checkbox"
                                    checked={isSelected}
                                    disabled={!isSelected && isLimitReached}
                                    onChange={(event) =>
                                        onCategoryChange(
                                            category.id,
                                            event.target.checked,
                                        )
                                    }
                                />

                                <span>
                                    <strong>{category.name}</strong>
                                    <small>{category.description}</small>
                                </span>
                            </label>
                        );
                    })}
                </div>
            )}
        </fieldset>
    );
}
