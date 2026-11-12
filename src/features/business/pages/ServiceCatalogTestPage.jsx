import { useServiceCatalog } from "../hooks/useServiceCatalog";

export default function ServiceCatalogTestPage() {
    const { categories, isLoading, error } = useServiceCatalog();

    if (isLoading) {
        return (
            <section>
                <h1>Prueba del catálogo de servicios</h1>
                <p>Cargando categorías y servicios...</p>
            </section>
        );
    }

    if (error) {
        return (
            <section>
                <h1>Prueba del catálogo de servicios</h1>
                <p role="alert">{error}</p>
            </section>
        );
    }

    const totalServices = categories.reduce(
        (total, category) => total + category.services.length,
        0,
    );

    return (
        <section>
            <h1>Prueba del catálogo de servicios</h1>

            <p>Categorías recibidas: {categories.length}</p>
            <p>Servicios recibidos: {totalServices}</p>

            {categories.map((category) => (
                <article key={category.id}>
                    <h2>{category.name}</h2>

                    {category.services.length === 0 ? (
                        <p>Esta categoría no tiene servicios activos.</p>
                    ) : (
                        <ul>
                            {category.services.map((service) => (
                                <li key={service.id}>{service.name}</li>
                            ))}
                        </ul>
                    )}
                </article>
            ))}
        </section>
    );
}
