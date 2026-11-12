import { useAuth } from "../../auth/hooks/useAuth";
import { useClientDashboard } from "../hooks/useClientDashboard";

// Componentes estructurales internos del Dashboard
import HeroSearch from "../components/clientDashboard/HeroSearch";
import CategoriesCarousel from "../components/clientDashboard/CategoriesCarousel";
import FeaturedBusiness from "../components/clientDashboard/FeaturedBusiness";
import NextAppointment from "../components/clientDashboard/NextAppointment";
import { ProfileSkeleton } from "../../../layout/components/ProfileSkeleton";

import styles from "./ClientDashboard.module.css";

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
            {isAuthenticated && <NextAppointment cita={citaAdaptada} />}

            {/* Contenido público del inicio */}
            <HeroSearch />
            <CategoriesCarousel />
            <FeaturedBusiness negocios={negocios} />
        </main>
    );
}
