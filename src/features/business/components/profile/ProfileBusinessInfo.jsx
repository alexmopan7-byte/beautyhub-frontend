import { MapPin, Phone, Tag } from "lucide-react";

import styles from "./ProfileBusinessInfo.module.css";

function ProfileBusinessInfo({ business, className }) {
    return (
        <section className={className}>
            <div className={styles.infoSection}>
                <h2>Sobre el negocio</h2>

                <p>
                    {business.description ||
                        "Este negocio aún no ha añadido una descripción."}
                </p>
            </div>

            {business.categories?.length > 0 && (
                <div className={styles.infoSection}>
                    <h2>Categorías</h2>

                    <div className={styles.categories}>
                        {business.categories.map((category) => (
                            <span key={category.id} className={styles.category}>
                                <Tag size={15} />
                                {category.name}
                            </span>
                        ))}
                    </div>
                </div>
            )}

            <div className={styles.infoSection}>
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
            </div>
        </section>
    );
}

export default ProfileBusinessInfo;
