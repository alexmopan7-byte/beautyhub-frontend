import { useAuth } from "../../../auth/hooks/useAuth";
import { BaseModal } from "../../../../shared/BaseModal";

import { PersonalDataForm } from "../forms/PersonalDataForm";
import { PaymentMethodsForm } from "../forms/PaymentMethodsForm";
import { PaymentsReceiptsForm } from "../forms/PaymentsReceipsForm";
import { StyleHistoryForm } from "../forms/StyleHistoryForm";
import { MyFavoritesForm } from "../forms/MyFavoritesForm";
import { SettingsPrivacyForm } from "../forms/SettingsPrivacyForm";
import { LogOutForm } from "../forms/LogOutForm";

export default function ProfileModals({
    activeModal,
    setActiveModal,
    profileData,
    setProfileData,
    onLogout,
}) {
    const { updateProfile } = useAuth();
    const closeModal = () => setActiveModal(null);

    return (
        <>
            {/* DATOS PERSONALES */}
            <BaseModal
                isOpen={activeModal === "datos"}
                onClose={closeModal}
                title="Datos Personales"
                subtitle="Actualiza tus datos de contacto para las reservas"
            >
                <PersonalDataForm
                    data={profileData.personalInfo}
                    onClose={closeModal}
                    onSave={async (newFields) => {
                        const updatedUser = await updateProfile(newFields);

                        setProfileData((previousProfile) => ({
                            ...previousProfile,
                            personalInfo: {
                                ...previousProfile.personalInfo,
                                firstName: updatedUser.firstName,
                                lastName: updatedUser.lastName,
                                email: updatedUser.email,
                                phone: updatedUser.phone,
                            },
                        }));
                    }}
                />
            </BaseModal>

            {/* MÉTODOS DE PAGO */}
            <BaseModal
                isOpen={activeModal === "pagos"}
                onClose={closeModal}
                title="Métodos de Pago"
                subtitle="Gestiona tus tarjetas de crédito y débito"
            >
                <PaymentMethodsForm
                    cards={profileData.paymentMethods || []}
                    onClose={closeModal}
                />
            </BaseModal>

            {/* HISTORIAL DE ESTILO */}
            <BaseModal
                isOpen={activeModal === "estilo"}
                onClose={closeModal}
                title="Mi Historial de Estilo"
            >
                <StyleHistoryForm
                    key={
                        activeModal === "estilo"
                            ? "estilo-abierto"
                            : "estilo-cerrado"
                    }
                    beautyProfile={profileData.beautyProfile}
                    onClose={closeModal}
                    onSave={(newEstilo) =>
                        setProfileData((p) => ({
                            ...p,
                            beautyProfile: newEstilo,
                        }))
                    }
                />
            </BaseModal>

            {/* HISTORIAL DE RECIBOS */}
            <BaseModal
                isOpen={activeModal === "historial"}
                onClose={closeModal}
                title="Historial de Pagos"
                subtitle="Consulta tus facturas y comprobantes anteriores"
            >
                <PaymentsReceiptsForm
                    receipts={profileData.paymentReceipts || []}
                    onClose={closeModal}
                />
            </BaseModal>

            {/* FAVORITOS */}
            <BaseModal
                isOpen={activeModal === "favoritos"}
                onClose={closeModal}
                title="Mis Negocios Favoritos"
                subtitle="Tus centros de estética y estilistas de confianza"
            >
                <MyFavoritesForm
                    favorites={profileData.favoriteSalons || []}
                    onClose={closeModal}
                />
            </BaseModal>

            {/* CONFIGURACIÓN */}
            <BaseModal
                isOpen={activeModal === "configuracion"}
                onClose={closeModal}
                title="Configuración y Privacidad"
            >
                <SettingsPrivacyForm
                    settings={profileData.settings}
                    onClose={closeModal}
                    onSave={(newSettings) =>
                        setProfileData((p) => ({
                            ...p,
                            settings: newSettings,
                        }))
                    }
                />
            </BaseModal>

            {/* CERRAR SESIÓN */}
            <BaseModal
                isOpen={activeModal === "salir"}
                onClose={closeModal}
                title="Cerrar Sesión"
            >
                <LogOutForm onConfirm={onLogout} onClose={closeModal} />
            </BaseModal>
        </>
    );
}
