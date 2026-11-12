import { useState } from "react";
import { Navigate, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";

export default function LoginPage() {
    const { login, isAuthenticated, isLoading } = useAuth();

    const navigate = useNavigate();
    const location = useLocation();

    const [email, setEmail] = useState("camila.vergara@email.com");
    const [password, setPassword] = useState("123456");
    const [error, setError] = useState("");

    if (isAuthenticated) {
        return <Navigate to="/" replace />;
    }

    async function handleSubmit(event) {
        event.preventDefault();
        setError("");

        try {
            await login(email, password);

            const destination = location.state?.from?.pathname || "/";
            navigate(destination, { replace: true });
        } catch (err) {
            setError(err.message || "No se pudo iniciar sesión.");
        }
    }

    return (
        <main>
            <h1>Iniciar sesión</h1>
            <p>Accede a tu cuenta del marketplace.</p>

            <form onSubmit={handleSubmit}>
                <label htmlFor="email">Correo electrónico</label>
                <input
                    id="email"
                    type="email"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    required
                />

                <label htmlFor="password">Contraseña</label>
                <input
                    id="password"
                    type="password"
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                    required
                />

                {error && <p role="alert">{error}</p>}

                <button type="submit" disabled={isLoading}>
                    {isLoading ? "Ingresando..." : "Ingresar"}
                </button>
            </form>

            <p>Prueba: camila.vergara@email.com / 123456</p>
        </main>
    );
}
