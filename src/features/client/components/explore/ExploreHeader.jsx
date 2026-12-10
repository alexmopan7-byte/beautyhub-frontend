import Styles from "./ExploreHeader.module.css";

export function ExploreHeader({
    activeMode,
    setActiveMode,
    searchQuery,
    setSearchQuery,
    activeCategory,
    setActiveCategory,
    activeCategories,
}) {
    const isBusinessMode = activeMode === "businesses";

    const placeholder = isBusinessMode
        ? "Buscar establecimientos..."
        : "Buscar servicios o tratamientos...";

    return (
        <section className={Styles.header}>
            {/* Selector principal del tipo de búsqueda */}
            <div
                className={Styles.modesBar}
                role="tablist"
                aria-label="Tipo de búsqueda"
            >
                <button
                    type="button"
                    role="tab"
                    aria-selected={isBusinessMode}
                    className={`${Styles.modeTab} ${
                        isBusinessMode ? Styles.modeTabActive : ""
                    }`}
                    onClick={() => setActiveMode("businesses")}
                >
                    Establecimientos
                </button>

                <button
                    type="button"
                    role="tab"
                    aria-selected={!isBusinessMode}
                    className={`${Styles.modeTab} ${
                        !isBusinessMode ? Styles.modeTabActive : ""
                    }`}
                    onClick={() => setActiveMode("services")}
                >
                    Servicios
                </button>
            </div>

            {/* Buscador */}
            <input
                type="search"
                className={Styles.searchBox}
                placeholder={placeholder}
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
                aria-label={placeholder}
            />

            {/* Categorías correspondientes al modo seleccionado */}
            <div
                className={Styles.categoriesBar}
                role="group"
                aria-label="Filtrar por categoría"
            >
                <button
                    type="button"
                    aria-pressed={activeCategory === null}
                    className={`${Styles.categoryTab} ${
                        activeCategory === null ? Styles.categoryTabActive : ""
                    }`}
                    onClick={() => setActiveCategory(null)}
                >
                    Todos
                </button>

                {activeCategories.map((category) => (
                    <button
                        key={category.id}
                        type="button"
                        aria-pressed={activeCategory === category.id}
                        className={`${Styles.categoryTab} ${
                            activeCategory === category.id
                                ? Styles.categoryTabActive
                                : ""
                        }`}
                        onClick={() => setActiveCategory(category.id)}
                    >
                        {category.name}
                    </button>
                ))}
            </div>
        </section>
    );
}
