import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
    Scissors,
    Sparkles,
    MopSparkles,
    PocketKnife,
    EyeClosed,
    Heart,
    Brush,
    PenTool,
} from "lucide-react";

import { getServiceCatalogRequest } from "../../../business/api/serviceCatalogApi";

import styles from "./DashboardCategoriesCarousel.module.css";
import dashboardStyles from "../../pages/ClientDashboardPage.module.css";

// Iconos asociados a los identificadores reales del catálogo.
const CATEGORY_ICONS = {
    barberia: PocketKnife,
    "cejas-pestanas": EyeClosed,
    "estetica-bienestar": Heart,
    unas: MopSparkles,
    maquillaje: Brush,
    "cuidado-capilar": Scissors,
    "tatuajes-piercing": PenTool,
};

export default function DashboardCategoriesCarousel() {
    const [categories, setCategories] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        let isMounted = true;

        async function loadCategories() {
            try {
                const response = await getServiceCatalogRequest();

                if (!response.success || !Array.isArray(response.data)) {
                    throw new Error(
                        "No fue posible cargar las categorías de servicios.",
                    );
                }

                if (isMounted) {
                    setCategories(response.data);
                }
            } catch (err) {
                console.error("Error cargando categorías del Dashboard:", err);

                if (isMounted) {
                    setError("No fue posible cargar las categorías.");
                }
            } finally {
                if (isMounted) {
                    setIsLoading(false);
                }
            }
        }

        loadCategories();

        return () => {
            isMounted = false;
        };
    }, []);

    return (
        <section
            className={dashboardStyles.section}
            aria-labelledby="categories-title"
            aria-busy={isLoading}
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

                {isLoading && (
                    <p className={styles.categoriesMessage}>
                        Cargando categorías...
                    </p>
                )}

                {!isLoading && error && (
                    <p className={styles.categoriesMessage} role="alert">
                        {error}
                    </p>
                )}

                {!isLoading && !error && categories.length === 0 && (
                    <p className={styles.categoriesMessage}>
                        No hay categorías disponibles por el momento.
                    </p>
                )}

                {!isLoading && !error && categories.length > 0 && (
                    <div className={styles.categories}>
                        {categories.map((category) => {
                            const IconComponent =
                                CATEGORY_ICONS[category.id] || Sparkles;

                            return (
                                <Link
                                    to={`/explorar?mode=services&categoryId=${encodeURIComponent(category.id)}`}
                                    key={category.id}
                                    className={styles.category}
                                    aria-label={`Ver servicios de ${category.name}`}
                                >
                                    <div className={styles.categoryIcon}>
                                        <IconComponent
                                            className={styles.categoryIconSvg}
                                            size={26}
                                            strokeWidth={1.8}
                                            aria-hidden="true"
                                        />
                                    </div>

                                    <span className={styles.categoryName}>
                                        {category.name}
                                    </span>
                                </Link>
                            );
                        })}
                    </div>
                )}
            </div>
        </section>
    );
}
