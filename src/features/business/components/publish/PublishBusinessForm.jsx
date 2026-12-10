import styles from "./PublishBusinessForm.module.css";

export default function PublishBusinessForm({ formData, onChange }) {
    return (
        <fieldset className={styles.fieldset}>
            <legend>Información del negocio</legend>

            <div className="form-field">
                <label className="form-label" htmlFor="business-name">
                    Nombre del negocio *
                </label>

                <input
                    className="form-control"
                    id="business-name"
                    name="name"
                    value={formData.name}
                    onChange={onChange}
                    placeholder="Ej. Studio Lumina"
                    maxLength={120}
                    required
                />
            </div>

            <div className="form-field">
                <label className="form-label" htmlFor="business-description">
                    Descripción
                </label>

                <textarea
                    className="form-control form-textarea"
                    id="business-description"
                    name="description"
                    value={formData.description}
                    onChange={onChange}
                    placeholder="Describe los servicios y la experiencia que ofreces."
                    rows={4}
                />
            </div>

            <div className={styles.grid}>
                <div className="form-field">
                    <label className="form-label" htmlFor="business-city">
                        Ciudad *
                    </label>

                    <input
                        className="form-control"
                        id="business-city"
                        name="city"
                        value={formData.city}
                        onChange={onChange}
                        maxLength={100}
                        required
                    />
                </div>

                <div className="form-field">
                    <label className="form-label" htmlFor="business-zone">
                        Zona o barrio *
                    </label>

                    <input
                        className="form-control"
                        id="business-zone"
                        name="zone"
                        value={formData.zone}
                        onChange={onChange}
                        placeholder="Ej. San Fernando"
                        maxLength={120}
                        required
                    />
                </div>
            </div>

            <div className="form-field">
                <label className="form-label" htmlFor="business-address">
                    Dirección
                </label>

                <input
                    className="form-control"
                    id="business-address"
                    name="address"
                    value={formData.address}
                    onChange={onChange}
                    placeholder="Dirección del establecimiento"
                />
            </div>

            <div className="form-field">
                <label className="form-label" htmlFor="business-phone">
                    Teléfono de contacto
                </label>

                <input
                    className="form-control"
                    id="business-phone"
                    name="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={onChange}
                    placeholder="Número de contacto"
                    maxLength={30}
                />
            </div>
        </fieldset>
    );
}
