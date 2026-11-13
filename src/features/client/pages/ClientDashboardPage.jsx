import { useAuth } from "../../auth/hooks/useAuth";
import { useClientDashboard } from "../hooks/useClientDashboard";

// Componentes estructurales internos del Dashboard
import DashboardHeroSearch from "../components/DashboardHeroSearch";
import DashboardCategoriesCarousel from "../components/DashboardCategoriesCarousel";
import DashboardFeaturedBusiness from "../components/DashboardFeaturedBusiness";
import DashboardNextAppointment from "../components/DashboardNextAppointment";
import { ProfileSkeleton } from "../../../layout/components/ProfileSkeleton";

import styles from "./ClientDashboardPage.module.css";

export default function ClientDashboard() {
    const { isAuthenticated } = useAuth();
    const { negocios, citaAdaptada, isLoading, error } = useClientDashboard();

    if (isLoading) return <ProfileSkeleton />;

    if (error) {
        return (
            <div className={styles.centerState} role="alert">
                <p>{error}</p>
            </div>
        );
    }

    return (
        <main className={styles.mainContent}>
            {/* La cita personal solo se muestra con sesión iniciada */}
            {isAuthenticated && (
                <DashboardNextAppointment cita={citaAdaptada} />
            )}

            {/* Contenido público del inicio */}
            <DashboardHeroSearch />
            <DashboardCategoriesCarousel />
            <DashboardFeaturedBusiness negocios={negocios} />
        </main>
    );
}
