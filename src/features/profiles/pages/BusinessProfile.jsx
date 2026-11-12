import { Link, useParams } from "react-router-dom";
import {
    ArrowLeft,
    MapPin,
    Phone,
    Tag,
    Store,
    Sparkles,
    Clock,
    Scissors,
} from "lucide-react";

import { useBusinessProfile } from "../hooks/useBusinessProfile";
import styles from "./BusinessProfile.module.css";

export default function BusinessProfile() {
    const { businessId } = useParams();

    const { business, images, services, isLoading, error, servicesError } =
        useBusinessProfile(businessId);
    console.log("GALERÍA GENERAL:", images);

    console.log(
        "OFERTAS CON SUBGALERÍAS:",
        services.map((service) => ({
            offerId: service.id,
            serviceName: service.serviceName,
            images: service.images,
        })),
    );
    console.log("Servicios públicos con sus imágenes:", services);

    if (isLoading) {
        return (
            <main className={styles.page}>
                <p role="status">Cargando perfil del negocio...</p>
            </main>
        );
    }

    if (error || !business) {
        return (
            <main className={styles.page}>
                <p role="alert" className={styles.error}>
                    {error || "No encontramos este negocio."}
                </p>

                <Link to="/explorar" className={styles.backLink}>
                    <ArrowLeft size={18} />
                    Volver a explorar
                </Link>
            </main>
        );
    }

    console.log("Imágenes de la galería:", images);
    console.log("Imágenes recibidas:", images);

    console.log("URL de la primera imagen:", images[0]?.imageUrl);

    return (
        <main className={styles.page}>
            <Link to="/explorar" className={styles.backLink}>
                <ArrowLeft size={18} />
                Volver a explorar
            </Link>

            <section className={styles.profile}>
                <div className={styles.cover}>
                    {business.photoUrl ? (
                        <img
                            src={business.photoUrl}
                            alt={`Fotografía de ${business.name}`}
                        />
                    ) : (
                        <div className={styles.coverPlaceholder}>
                            <Store size={52} />
                            <span>Perfil de BeautyHub</span>
                        </div>
                    )}
                </div>

                <div className={styles.content}>
                    <div className={styles.heading}>
                        <div>
                            <span className={styles.eyebrow}>
                                Perfil del negocio
                            </span>

                            <h1>{business.name}</h1>

                            <p className={styles.location}>
                                <MapPin size={18} />
                                {[business.zone, business.city]
                                    .filter(Boolean)
                                    .join(", ")}
                            </p>
                        </div>

                        <span className={styles.status}>
                            <span className={styles.statusDot} />
                            Disponible
                        </span>
                    </div>

                    {images.length > 0 && (
                        <section className={styles.section}>
                            <h2>Galería del negocio</h2>

                            <div className={styles.gallery}>
                                {images.map((image) => (
                                    <img
                                        key={image.id}
                                        src={image.imageUrl}
                                        alt={`Fotografía de ${business.name}`}
                                        className={styles.galleryImage}
                                        loading="lazy"
                                    />
                                ))}
                            </div>
                        </section>
                    )}

                    <section className={styles.section}>
                        <h2>Servicios disponibles</h2>

                        {servicesError ? (
                            <p role="status">
                                No fue posible cargar los servicios en este
                                momento.
                            </p>
                        ) : services.length === 0 ? (
                            <p>
                                Este negocio aún no tiene servicios disponibles
                                publicados.
                            </p>
                        ) : (
                            <div className={styles.servicesList}>
                                {services.map((service) => {
                                    const generalImages = (
                                        service.images ?? []
                                    ).filter(
                                        (image) =>
                                            !image.businessServiceOptionId,
                                    );

                                    const options = service.options ?? [];

                                    const formatPrice = (price) =>
                                        new Intl.NumberFormat("es-CO", {
                                            style: "currency",
                                            currency: "COP",
                                            maximumFractionDigits: 0,
                                        }).format(Number(price));

                                    return (
                                        <article
                                            key={service.id}
                                            className={styles.serviceCard}
                                        >
                                            <div
                                                className={styles.serviceHeader}
                                            >
                                                <div>
                                                    <span
                                                        className={
                                                            styles.serviceCategory
                                                        }
                                                    >
                                                        {service.categoryName}
                                                    </span>

                                                    <h3>
                                                        {service.serviceName}
                                                    </h3>
                                                </div>

                                                <Scissors
                                                    size={21}
                                                    aria-hidden="true"
                                                />
                                            </div>

                                            {service.description && (
                                                <p
                                                    className={
                                                        styles.serviceDescription
                                                    }
                                                >
                                                    {service.description}
                                                </p>
                                            )}

                                            {/* Galería general del servicio */}
                                            {generalImages.length > 0 && (
                                                <div
                                                    className={
                                                        styles.serviceGallerySection
                                                    }
                                                >
                                                    <h4>Trabajos realizados</h4>

                                                    <div
                                                        className={
                                                            styles.serviceGallery
                                                        }
                                                    >
                                                        {generalImages.map(
                                                            (image) => (
                                                                <figure
                                                                    key={
                                                                        image.id
                                                                    }
                                                                    className={
                                                                        styles.serviceGalleryItem
                                                                    }
                                                                >
                                                                    <img
                                                                        src={
                                                                            image.imageUrl
                                                                        }
                                                                        alt={
                                                                            image.altText ||
                                                                            `Trabajo realizado de ${service.serviceName}`
                                                                        }
                                                                        loading="lazy"
                                                                    />

                                                                    {image.description && (
                                                                        <figcaption>
                                                                            {
                                                                                image.description
                                                                            }
                                                                        </figcaption>
                                                                    )}
                                                                </figure>
                                                            ),
                                                        )}
                                                    </div>
                                                </div>
                                            )}

                                            {/* Oferta principal */}
                                            <div className={styles.offerBlock}>
                                                <div
                                                    className={
                                                        styles.offerHeading
                                                    }
                                                >
                                                    <div>
                                                        <span
                                                            className={
                                                                styles.offerLabel
                                                            }
                                                        >
                                                            Modalidad estándar
                                                        </span>
                                                        <h4>
                                                            {
                                                                service.serviceName
                                                            }
                                                        </h4>
                                                    </div>
                                                </div>

                                                <div
                                                    className={
                                                        styles.serviceDetails
                                                    }
                                                >
                                                    <span>
                                                        <Clock
                                                            size={16}
                                                            aria-hidden="true"
                                                        />
                                                        {
                                                            service.durationMinutes
                                                        }{" "}
                                                        min
                                                    </span>

                                                    <strong>
                                                        {formatPrice(
                                                            service.price,
                                                        )}
                                                    </strong>
                                                </div>
                                            </div>

                                            {/* Alternativas comerciales */}
                                            {options.length > 0 && (
                                                <div
                                                    className={
                                                        styles.optionsSection
                                                    }
                                                >
                                                    <h4>
                                                        Otras modalidades
                                                        disponibles
                                                    </h4>

                                                    <div
                                                        className={
                                                            styles.optionsList
                                                        }
                                                    >
                                                        {options.map(
                                                            (option) => {
                                                                const optionImages =
                                                                    (
                                                                        service.images ??
                                                                        []
                                                                    ).filter(
                                                                        (
                                                                            image,
                                                                        ) =>
                                                                            image.businessServiceOptionId ===
                                                                            option.id,
                                                                    );

                                                                return (
                                                                    <div
                                                                        key={
                                                                            option.id
                                                                        }
                                                                        className={
                                                                            styles.optionCard
                                                                        }
                                                                    >
                                                                        <div
                                                                            className={
                                                                                styles.optionHeader
                                                                            }
                                                                        >
                                                                            <h5>
                                                                                {
                                                                                    option.name
                                                                                }
                                                                            </h5>
                                                                        </div>

                                                                        {option.description && (
                                                                            <p
                                                                                className={
                                                                                    styles.optionDescription
                                                                                }
                                                                            >
                                                                                {
                                                                                    option.description
                                                                                }
                                                                            </p>
                                                                        )}

                                                                        {optionImages.length >
                                                                            0 && (
                                                                            <div
                                                                                className={
                                                                                    styles.optionGallerySection
                                                                                }
                                                                            >
                                                                                <span>
                                                                                    Imágenes
                                                                                    de
                                                                                    esta
                                                                                    modalidad
                                                                                </span>

                                                                                <div
                                                                                    className={
                                                                                        styles.serviceGallery
                                                                                    }
                                                                                >
                                                                                    {optionImages.map(
                                                                                        (
                                                                                            image,
                                                                                        ) => (
                                                                                            <figure
                                                                                                key={
                                                                                                    image.id
                                                                                                }
                                                                                                className={
                                                                                                    styles.serviceGalleryItem
                                                                                                }
                                                                                            >
                                                                                                <img
                                                                                                    src={
                                                                                                        image.imageUrl
                                                                                                    }
                                                                                                    alt={
                                                                                                        image.altText ||
                                                                                                        `Imagen de ${option.name}`
                                                                                                    }
                                                                                                    loading="lazy"
                                                                                                />

                                                                                                {image.description && (
                                                                                                    <figcaption>
                                                                                                        {
                                                                                                            image.description
                                                                                                        }
                                                                                                    </figcaption>
                                                                                                )}
                                                                                            </figure>
                                                                                        ),
                                                                                    )}
                                                                                </div>
                                                                            </div>
                                                                        )}

                                                                        <div
                                                                            className={
                                                                                styles.optionDetails
                                                                            }
                                                                        >
                                                                            <span>
                                                                                <Clock
                                                                                    size={
                                                                                        16
                                                                                    }
                                                                                    aria-hidden="true"
                                                                                />
                                                                                {
                                                                                    option.durationMinutes
                                                                                }{" "}
                                                                                min
                                                                            </span>

                                                                            <strong>
                                                                                {formatPrice(
                                                                                    option.price,
                                                                                )}
                                                                            </strong>
                                                                        </div>
                                                                    </div>
                                                                );
                                                            },
                                                        )}
                                                    </div>
                                                </div>
                                            )}
                                        </article>
                                    );
                                })}
                            </div>
                        )}
                    </section>

                    <section className={styles.section}>
                        <h2>Sobre el negocio</h2>
                        <p>
                            {business.description ||
                                "Este negocio aún no ha añadido una descripción."}
                        </p>
                    </section>

                    {business.featuredService && (
                        <section className={styles.featured}>
                            <Sparkles size={21} />
                            <div>
                                <h2>Servicio destacado</h2>
                                <p>{business.featuredService}</p>
                            </div>
                        </section>
                    )}

                    {business.categories?.length > 0 && (
                        <section className={styles.section}>
                            <h2>Especialidades</h2>

                            <div className={styles.categories}>
                                {business.categories.map((category) => (
                                    <span
                                        key={category.id}
                                        className={styles.category}
                                    >
                                        <Tag size={15} />
                                        {category.name}
                                    </span>
                                ))}
                            </div>
                        </section>
                    )}

                    <section className={styles.section}>
                        <h2>Ubicación y contacto</h2>

                        <div className={styles.contactList}>
                            {business.address && (
                                <p>
                                    <MapPin size={18} />
                                    {business.address}
                                </p>
                            )}

                            {business.phone && (
                                <p>
                                    <Phone size={18} />
                                    {business.phone}
                                </p>
                            )}

                            <p>
                                <MapPin size={18} />
                                {[business.zone, business.city]
                                    .filter(Boolean)
                                    .join(", ")}
                            </p>
                        </div>
                    </section>
                </div>
            </section>
        </main>
    );
}
