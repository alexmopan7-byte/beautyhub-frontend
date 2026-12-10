import styles from "./LoadingState.module.css";

export default function LoadingState({ message = "Cargando..." }) {
    return (
        <div className="container">
            <div
                className={styles.centerState}
                role="status"
                aria-live="polite"
            >
                <div className={styles.spinner}></div>
                <p>{message}</p>
            </div>
        </div>
    );
}
