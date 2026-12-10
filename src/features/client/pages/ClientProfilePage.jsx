import { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
// Hooks
import { useLogout } from "../hooks/useLogout";
import { useClientProfile } from "../hooks/useClientProfile";
import { useProfileMenu } from "../hooks/useProfileMenu";

// Componentes
import { ProfileSkeleton } from "../../../shared/ProfileSkeleton";
import { ProfileHero } from "../components/profile/ProfileHero";
import { ProfileLoyaltyCard } from "../components/profile/ProfileLoyaltyCard";
import { ProfileMenuBlock } from "../components/profile/ProfileMenuBlock";
import ProfileModals from "../components/profile/ProfileModals";

import styles from "./ClientProfilePage.module.css";

export default function ClientProfile() {
    const { profileData, isLoading, error, setProfileData } =
        useClientProfile();

    // Estado central de los modales
    const [activeModal, setActiveModal] = useState(null);

    // Escuchar órdenes provenientes del Header
    const location = useLocation();

    useEffect(() => {
        if (location.state?.openModal) {
            setActiveModal(location.state.openModal);

            window.history.replaceState({}, document.title);
        }
    }, [location]);

    // Menús del perfil
    const { accountMenu, experienceMenu, supportMenu } = useProfileMenu({
        setActiveModal,
        profileData,
    });
    const handleLogout = useLogout(() => setActiveModal(null));

    if (isLoading) {
        return <ProfileSkeleton />;
    }

    if (error) {
        return (
            <div className={styles.centerState} role="alert">
                <p>{error}</p>
            </div>
        );
    }
    if (!profileData) {
        return (
            <div className={styles.centerState}>
                <p>No hay información de usuario disponible.</p>
            </div>
        );
    }

    return (
        <div className="container">
            <main className={styles.profileContainer}>
                <div className={styles.profileGrid}>
                    {/* PERFIL */}
                    <aside className={styles.sidebarLayout}>
                        <ProfileHero
                            personalInfo={profileData.personalInfo}
                            reputation={profileData.reputation}
                        />

                        <ProfileLoyaltyCard
                            loyaltyProgram={profileData.loyaltyProgram}
                        />
                    </aside>

                    {/* MENÚS */}
                    <div className={styles.mainLayout}>
                        <ProfileMenuBlock
                            title="Mi Cuenta"
                            ariaLabel="Gestión de cuenta"
                            items={accountMenu}
                        />

                        <ProfileMenuBlock
                            title="Mi Experiencia"
                            ariaLabel="Preferencias y favoritos"
                            items={experienceMenu}
                        />

                        <ProfileMenuBlock
                            title="Soporte"
                            ariaLabel="Ajustes y soporte técnico"
                            items={supportMenu}
                        />
                    </div>
                </div>
            </main>

            {/* MODALES */}
            <ProfileModals
                activeModal={activeModal}
                setActiveModal={setActiveModal}
                profileData={profileData}
                setProfileData={setProfileData}
                onLogout={handleLogout}
            />
        </div>
    );
}
