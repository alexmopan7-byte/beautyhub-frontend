// Importamos la lista de palabras desde tu archivo de constantes 🔑
import { MARKETPLACE_CATEGORIES } from "../../../../constants/categoriesConstant";
import Styles from "./ExploreHeader.module.css";

export function ExploreHeader({
    searchQuery,
    setSearchQuery,
    activeCategory,
    setActiveCategory,
}) {
    return (
        <>
            {/* Buscador de Texto Semántico */}
            <input
                type="search"
                className={Styles.searchBox}
                placeholder="Buscar establecimientos, servicios, tratamientos..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                aria-label="Buscar servicios o establecimientos"
            />

            {/* Barra de Filtros por Categoría */}
            <div
                className={Styles.categoriesBar}
                role="tablist"
                aria-label="Categorías"
            >
                {MARKETPLACE_CATEGORIES.map((cat) => (
                    <button
                        key={cat.id}
                        type="button"
                        role="tab"
                        aria-selected={activeCategory === cat.label}
                        className={`${Styles.categoryTab} ${
                            activeCategory === cat.label
                                ? Styles.categoryTabActive
                                : ""
                        }`}
                        onClick={() => setActiveCategory(cat.label)}
                    >
                        {cat.label}
                    </button>
                ))}
            </div>
        </>
    );
}
