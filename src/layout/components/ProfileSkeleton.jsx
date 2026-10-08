/* ---------------------------------------------
            ANIMACION DE CARGA DEL PERFIL                 
------------------------------------------------*/
import styles from "./ProfileSkeleton.module.css";

export function ProfileSkeleton() {
    return (
        <div className="container">
            <div
                className={styles.centerState}
                role="status"
                aria-live="polite"
            >
                {/* Spinner animado que ya tenías */}
                <div className={styles.spinner}></div>
                <p>Cargando con mucho estilo...</p>
            </div>
        </div>
    );
}
