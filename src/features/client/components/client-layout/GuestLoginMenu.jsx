import { useState } from "react";
import { Link } from "react-router-dom";
import { LogIn } from "lucide-react";
import styles from "./HeaderProfileDropdown.module.css";

export const GuestLoginMenu = ({ onLogin, onClose, isLoading = false }) => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");

        try {
            await onLogin(email.trim(), password);

            // Solo cerramos el menú si el acceso fue exitoso.
            onClose();
            setEmail("");
            setPassword("");
        } catch (err) {
            setError(
                err?.message ||
                    "No se pudo iniciar sesión. Verifica tus credenciales.",
            );
        }
    };

    return (
        <div
            className={styles.userBrief}
            style={{
                flexDirection: "column",
                alignItems: "stretch",
                gap: "12px",
            }}
        >
            <div className={styles.textMeta}>
                <span className={styles.name}>¡Bienvenido/a a BeautyHub!</span>

                <span
                    style={{
                        fontSize: "12px",
                        color: "var(--color-text-secondary)",
                        marginTop: "4px",
                    }}
                >
                    Inicia sesión para realizar reservas y acceder a tu perfil.
                </span>
            </div>

            <form
                onSubmit={handleSubmit}
                style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "10px",
                    width: "100%",
                }}
            >
                <input
                    type="email"
                    placeholder="Correo electrónico"
                    aria-label="Correo electrónico"
                    autoComplete="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    disabled={isLoading}
                    style={{
                        padding: "8px 12px",
                        borderRadius: "var(--radius-sm)",
                        border: "1px solid var(--color-border)",
                        background: "var(--color-background-subtle)",
                        fontSize: "13px",
                        color: "var(--color-text)",
                    }}
                />

                <input
                    type="password"
                    placeholder="Contraseña"
                    aria-label="Contraseña"
                    autoComplete="current-password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    disabled={isLoading}
                    style={{
                        padding: "8px 12px",
                        borderRadius: "var(--radius-sm)",
                        border: "1px solid var(--color-border)",
                        background: "var(--color-background-subtle)",
                        fontSize: "13px",
                        color: "var(--color-text)",
                    }}
                />

                {error && (
                    <p
                        role="alert"
                        style={{
                            color: "var(--color-danger, #dc2626)",
                            fontSize: "12px",
                            margin: 0,
                        }}
                    >
                        {error}
                    </p>
                )}

                <button
                    type="submit"
                    disabled={isLoading}
                    className={`${styles.menuItem} ${styles.switchRoleItem}`}
                    style={{
                        justifyContent: "center",
                        margin: "4px 0 0 0",
                    }}
                >
                    <span className={styles.iconWrapper}>
                        <LogIn size={16} />
                    </span>

                    <span>
                        {isLoading ? "Iniciando sesión..." : "Iniciar sesión"}
                    </span>
                </button>
            </form>

            <div
                style={{
                    borderTop: "1px solid var(--color-border)",
                    paddingTop: "8px",
                    textAlign: "center",
                    fontSize: "12px",
                }}
            >
                <span style={{ color: "var(--color-text-secondary)" }}>
                    ¿Aún no tienes cuenta?{" "}
                </span>

                <Link
                    to="/registro"
                    onClick={onClose}
                    style={{
                        color: "var(--color-primary-dark)",
                        fontWeight: "600",
                        textDecoration: "none",
                    }}
                >
                    Regístrate
                </Link>
            </div>
        </div>
    );
};
