import { Link, useParams } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

import { useBusinessProfile } from "../hooks/useBusinessProfile";

import LoadingState from "../../../shared/LoadingState";

import ProfileHeader from "../components/profile/ProfileHeader";
import ProfileGallery from "../components/profile/ProfileGallery";
import ProfileServices from "../components/profile/ProfileServices";
import ProfileBusinessInfo from "../components/profile/ProfileBusinessInfo";

import styles from "./BusinessProfilePage.module.css";

export default function BusinessProfilePage() {
    const { businessId } = useParams();

    const { business, images, services, isLoading, error, servicesError } =
        useBusinessProfile(businessId);

    if (isLoading) {
        return <LoadingState message="Cargando perfil del negocio..." />;
    }

    if (error || !business) {
        return (
            <main className={styles.page}>
                <p role="alert" className={styles.error}>
                    {error || "No encontramos este negocio."}
                </p>

                <Link to="/explorar" className={styles.backLink}>
                    <ArrowLeft size={18} />
                    Volver a explorar
                </Link>
            </main>
        );
    }

    return (
        <main className={styles.page}>
            <Link to="/explorar" className={styles.backLink}>
                <ArrowLeft size={18} />
                Volver a explorar
            </Link>
            <section className={styles.profile}>
                <ProfileHeader business={business}>
                    <ProfileGallery
                        images={images}
                        businessName={business.name}
                        className={styles.section}
                    />

                    <ProfileServices
                        services={services}
                        servicesError={servicesError}
                        className={styles.section}
                    />

                    <ProfileBusinessInfo
                        business={business}
                        className={styles.section}
                    />
                </ProfileHeader>
            </section>
        </main>
    );
}
