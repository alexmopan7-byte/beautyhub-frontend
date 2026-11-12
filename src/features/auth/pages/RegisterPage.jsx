import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import { registerRequest } from "../../../api/authApi";
import { ArrowLeft, User, Mail, Phone, Lock, Sparkles } from "lucide-react";

import styles from "./RegisterPage.module.css";

export default function RegisterPage() {
    const navigate = useNavigate();
    const { login } = useAuth();

    const [formData, setFormData] = useState({
        firstName: "",
        lastName: "",
        email: "",
        phone: "",
        password: "",
    });

    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState("");

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData((previous) => ({
            ...previous,
            [name]: value,
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        setIsLoading(true);

        try {
            const userData = {
                firstName: formData.firstName.trim(),
                lastName: formData.lastName.trim(),
                email: formData.email.trim().toLowerCase(),
                phone: formData.phone.trim(),
                password: formData.password,
            };

            // 1. Crear la cuenta en PostgreSQL.
            await registerRequest(userData);

            // 2. Iniciar sesión con las credenciales recién registradas.
            await login(userData.email, userData.password);

            // 3. Entrar en BeautyHub.
            navigate("/", { replace: true });
        } catch (err) {
            setError(
                err?.message ||
                    "No se pudo crear la cuenta. Inténtalo nuevamente.",
            );
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className={styles.registerContainer}>
            {/* ENCABEZADO SUPERIOR */}
            <header className={styles.topHeader}>
                <Link
                    to="/"
                    className={styles.backButton}
                    aria-label="Volver al inicio"
                >
                    <ArrowLeft size={20} />
                    <span>Volver al inicio</span>
                </Link>
            </header>

            {/* TARJETA DE REGISTRO */}
            <main className={styles.formCard}>
                {/* IDENTIDAD DE MARCA */}
                <div className={styles.brandHeader}>
                    <div className={styles.iconBadge}>
                        <Sparkles size={24} />
                    </div>

                    <h1>Crea tu cuenta en BeautyHub</h1>

                    <p>Encuentra y reserva tus citas de belleza en segundos</p>
                </div>

                {/* FORMULARIO */}
                <form onSubmit={handleSubmit} className={`form ${styles.form}`}>
                    {/* NOMBRE Y APELLIDO */}
                    <div className={styles.row}>
                        <div className="form-field">
                            <label className="form-label" htmlFor="firstName">
                                Nombre
                            </label>

                            <div className={styles.inputWrapper}>
                                <User size={18} className={styles.inputIcon} />

                                <input
                                    className={`form-control ${styles.inputWithIcon}`}
                                    type="text"
                                    id="firstName"
                                    name="firstName"
                                    placeholder="Camila"
                                    value={formData.firstName}
                                    onChange={handleChange}
                                    autoComplete="given-name"
                                    required
                                    disabled={isLoading}
                                />
                            </div>
                        </div>

                        <div className="form-field">
                            <label className="form-label" htmlFor="lastName">
                                Apellido
                            </label>

                            <div className={styles.inputWrapper}>
                                <input
                                    className={`form-control ${styles.inputWithoutIcon}`}
                                    type="text"
                                    id="lastName"
                                    name="lastName"
                                    placeholder="Vergara"
                                    value={formData.lastName}
                                    onChange={handleChange}
                                    autoComplete="family-name"
                                    required
                                    disabled={isLoading}
                                />
                            </div>
                        </div>
                    </div>

                    {/* CORREO ELECTRÓNICO */}
                    <div className="form-field">
                        <label className="form-label" htmlFor="email">
                            Correo electrónico
                        </label>

                        <div className={styles.inputWrapper}>
                            <Mail size={18} className={styles.inputIcon} />

                            <input
                                className={`form-control ${styles.inputWithIcon}`}
                                type="email"
                                id="email"
                                name="email"
                                placeholder="camila@ejemplo.com"
                                value={formData.email}
                                onChange={handleChange}
                                autoComplete="email"
                                required
                                disabled={isLoading}
                            />
                        </div>
                    </div>

                    {/* TELÉFONO */}
                    <div className="form-field">
                        <label className="form-label" htmlFor="phone">
                            Teléfono / WhatsApp
                        </label>

                        <div className={styles.inputWrapper}>
                            <Phone size={18} className={styles.inputIcon} />

                            <input
                                className={`form-control ${styles.inputWithIcon}`}
                                type="tel"
                                id="phone"
                                name="phone"
                                placeholder="+57 312 456 7890"
                                value={formData.phone}
                                onChange={handleChange}
                                autoComplete="tel"
                                required
                                disabled={isLoading}
                            />
                        </div>
                    </div>

                    {/* CONTRASEÑA */}
                    <div className="form-field">
                        <label className="form-label" htmlFor="password">
                            Contraseña
                        </label>

                        <div className={styles.inputWrapper}>
                            <Lock size={18} className={styles.inputIcon} />

                            <input
                                className={`form-control ${styles.inputWithIcon}`}
                                type="password"
                                id="password"
                                name="password"
                                placeholder="Mínimo 6 caracteres"
                                value={formData.password}
                                onChange={handleChange}
                                autoComplete="new-password"
                                minLength={6}
                                required
                                disabled={isLoading}
                            />
                        </div>
                    </div>

                    {/* MENSAJE DE ERROR */}
                    {error && (
                        <p className="form-error" role="alert">
                            {error}
                        </p>
                    )}

                    {/* BOTÓN DE REGISTRO */}
                    <button
                        type="submit"
                        className={`button button-primary ${styles.submitButton}`}
                        disabled={isLoading}
                    >
                        {isLoading
                            ? "Creando tu cuenta..."
                            : "Registrarme e iniciar sesión"}
                    </button>
                </form>

                {/* PIE DEL FORMULARIO */}
                <div className={styles.footerText}>
                    <p>
                        ¿Ya tienes una cuenta?{" "}
                        <Link to="/" className={styles.linkBold}>
                            Inicia sesión desde el menú superior
                        </Link>
                    </p>
                </div>
            </main>
        </div>
    );
}
