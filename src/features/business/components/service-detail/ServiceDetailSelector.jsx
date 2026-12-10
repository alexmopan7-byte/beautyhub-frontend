import styles from "./ServiceDetailSelector.module.css";

export default function ServiceDetailSelector({
    service,
    options = [],
    selectedOptionId,
    onSelect,
}) {
    return (
        <aside
            className={styles.selector}
            aria-label="Seleccionar servicio o alternativa"
        >
            <div className={styles.options}>
                <button
                    type="button"
                    className={`${styles.option} ${
                        selectedOptionId === null ? styles.active : ""
                    }`}
                    onClick={() => onSelect(null)}
                    aria-pressed={selectedOptionId === null}
                >
                    <span className={styles.optionName}>
                        {service.serviceName}
                    </span>
                </button>

                {options.map((option) => (
                    <button
                        key={option.id}
                        type="button"
                        className={`${styles.option} ${
                            selectedOptionId === option.id ? styles.active : ""
                        }`}
                        onClick={() => onSelect(option.id)}
                        aria-pressed={selectedOptionId === option.id}
                    >
                        <span className={styles.optionName}>{option.name}</span>
                    </button>
                ))}
            </div>
        </aside>
    );
}
