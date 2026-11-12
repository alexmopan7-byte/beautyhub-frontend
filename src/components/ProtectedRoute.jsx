import { Outlet } from "react-router-dom";
import { useAuth } from "../features/auth/hooks/useAuth";

export default function ProtectedRoute({
    title = "Esta sección es para nuestros clientes",
    message = "Inicia sesión para consultar tus citas, gestionar tu perfil y disfrutar de las funciones de BeautyHub.",
}) {
    const { isAuthenticated, isLoading } = useAuth();

    // Esperar a que termine la restauración de la sesión.
    if (isLoading) {
        return (
            <section
                style={{
                    maxWidth: "560px",
                    margin: "64px auto",
                    padding: "32px 24px",
                    textAlign: "center",
                }}
                aria-live="polite"
            >
                <p>Verificando tu sesión...</p>
            </section>
        );
    }

    // Impedir el acceso si no existe una sesión válida.
    if (!isAuthenticated) {
        return (
            <section
                style={{
                    maxWidth: "560px",
                    margin: "64px auto",
                    padding: "32px 24px",
                    textAlign: "center",
                }}
            >
                <div
                    aria-hidden="true"
                    style={{
                        fontSize: "42px",
                        marginBottom: "16px",
                    }}
                >
                    🔐
                </div>

                <h1>{title}</h1>
                <p>{message}</p>

                <p style={{ fontWeight: "600" }}>
                    Inicia sesión desde el menú de tu cuenta para continuar.
                </p>
            </section>
        );
    }

    // Si hay una sesión válida, renderizar la ruta protegida.
    return <Outlet />;
}
