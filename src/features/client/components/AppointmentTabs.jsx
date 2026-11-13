// Importamos su propia hoja de estilos exclusiva 🔑
import styles from "./AppointmentTabs.module.css";

export function AppointmentTabs({ activeTab, setActiveTab }) {
    return (
        <div
            className={styles.tabsHeader}
            role="tablist"
            aria-label="Filtro de citas"
        >
            <button
                type="button"
                role="tab"
                aria-selected={activeTab === "proximas"}
                className={`${styles.tabButton} ${activeTab === "proximas" ? styles.tabButtonActive : ""}`}
                onClick={() => setActiveTab("proximas")}
            >
                Próximas Citas
            </button>
            <button
                type="button"
                role="tab"
                aria-selected={activeTab === "historial"}
                className={`${styles.tabButton} ${activeTab === "historial" ? styles.tabButtonActive : ""}`}
                onClick={() => setActiveTab("historial")}
            >
                Historial de Citas
            </button>
        </div>
    );
}
