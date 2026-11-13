import { Link } from "react-router-dom";

import { MARKETPLACE_CATEGORIES } from "../../../constants/categoriesConstant";
// 1. Mantienes tus estilos locales del carrusel
import styles from "./DashboardCategoriesCarousel.module.css";
// 2. Importas los estilos de la página (Ajusta la ruta si están en carpetas distintas)
import dashboardStyles from "../pages/ClientDashboardPage.module.css";

export default function DashboardCategoriesCarousel() {
    return (
        <section
            className={dashboardStyles.section}
            aria-labelledby="categories-title"
        >
            <div className="container">
                <div className={dashboardStyles.sectionHeader}>
                    <div>
                        <h2
                            id="categories-title"
                            className={dashboardStyles.sectionTitle}
                        >
                            ¿Qué necesitas?
                        </h2>
                        <p className={dashboardStyles.sectionSubtitle}>
                            Encuentra el servicio ideal para ti.
                        </p>
                    </div>
                </div>

                {/* Contenedor del Carrusel */}
                <div className={styles.categories}>
                    {MARKETPLACE_CATEGORIES.filter(
                        (cat) => cat.id !== "todos",
                    ).map((cat) => {
                        const IconComponent = cat.icon; // El componente de Lucide se almacena en una variable

                        return (
                            <Link
                                to="/explorar" // Lo mandamos a la ruta de exploración global
                                state={{ selectCategory: cat.label }} // 🚀 Enviamos como "estado invisible" el nombre exacto de la categoría
                                key={cat.id}
                                className={styles.category}
                                aria-label={`Ver servicios de ${cat.label}`}
                            >
                                {" "}
                                <div className={styles.categoryIcon}>
                                    <IconComponent
                                        className={styles.categoryIconSvg}
                                        size={26}
                                        strokeWidth={1.8}
                                        aria-hidden="true"
                                    />
                                </div>
                                <span className={styles.categoryName}>
                                    {cat.label}
                                </span>
                            </Link>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
