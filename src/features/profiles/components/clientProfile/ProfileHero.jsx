import { Star } from "lucide-react";
import styles from "./ProfileHero.module.css";

export function ProfileHero({ personalInfo, reputation }) {
    return (
        <section
            className={styles.heroCard}
            aria-label="Tarjeta de identificación"
        >
            {/* Contenedor del Avatar con el anillo de degradado */}
            <div className={styles.avatarWrapper}>
                {personalInfo.avatarUrl ? (
                    <img
                        src={personalInfo.avatarUrl}
                        alt={`Foto de perfil de ${personalInfo.firstName}`}
                        className={styles.avatarImg}
                    />
                ) : (
                    <div
                        className={styles.avatarFallback}
                        role="img"
                        aria-label={`Avatar de ${personalInfo.firstName}`}
                    >
                        {personalInfo.firstName?.charAt(0)?.toUpperCase() ||
                            "U"}
                    </div>
                )}
                {/* Calificación promedio calculada por los negocios */}
                <div
                    className={styles.ratingBadge}
                    title="Tu calificación como cliente"
                >
                    <Star
                        size={14}
                        fill="currentColor"
                        color="var(--color-warning)"
                    />
                    <span>{reputation.averageRating}</span>
                </div>
            </div>

            {/* Información textual del usuario */}
            <div className={styles.userInfo}>
                <h1 className={styles.userName}>
                    {personalInfo.firstName} {personalInfo.lastName}
                </h1>
                <p className={styles.userMeta}>
                    {personalInfo.location} • Miembro desde{" "}
                    {personalInfo.joinedDate}
                </p>
            </div>

            {/* Etiquetas / Tags de comportamiento asignadas por los salones */}
            <div
                className={styles.tagsContainer}
                aria-label="Características de cliente"
            >
                {reputation.tags.map((tag, index) => (
                    <span key={index} className={styles.tag}>
                        {tag}
                    </span>
                ))}
            </div>
        </section>
    );
}
