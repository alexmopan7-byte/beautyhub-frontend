import { useClientDashboard } from "../hooks/useClientDashboard";
// Componentes estructurales internos del Dashboard
import HeroSearch from "../components/clientDashboard/HeroSearch";
import CategoriesCarousel from "../components/clientDashboard/CategoriesCarousel";
import FeaturedBusiness from "../components/clientDashboard/FeaturedBusiness";
import NextAppointment from "../components/clientDashboard/NextAppointment";
import { ProfileSkeleton } from "../../../layout/components/ProfileSkeleton";
// Mocks Centralizados de Información
import styles from "./ClientDashboard.module.css";

export default function ClientDashboard() {
    const { negocios, citaAdaptada, isLoading, error } = useClientDashboard();

    // Controles de ciclo de vida visual
    if (isLoading) return <ProfileSkeleton />;

    if (error) {
        return (
            <div className={styles.centerState} role="alert">
                <p>{error}</p>
            </div>
        );
    }

    return (
        <>
            <main className={styles.mainContent}>
                {/* Inyectamos los datos adaptados de forma limpia. Si es null, tu TS ejecuta el return null de forma segura */}
                <NextAppointment cita={citaAdaptada} />

                <HeroSearch />
                <CategoriesCarousel />
                <FeaturedBusiness negocios={negocios} />
            </main>
        </>
    );
}
