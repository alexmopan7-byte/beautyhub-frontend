import { Routes, Route } from "react-router-dom";

import { ClientLayout } from "./features/client/layout/ClientLayout";
import { BusinessLayout } from "./features/business/layout/BusinessLayout";

import ClientDashboardPage from "./features/client/pages/ClientDashboardPage";
import ExplorePage from "./features/client/pages/ExplorePage";
import AppointmentPage from "./features/client/pages/AppointmentPage";
import ClientProfilePage from "./features/client/pages/ClientProfilePage";

import BusinessProfilePage from "./features/business/pages/BusinessProfilePage";
import BusinessDashboardPage from "./features/business/pages/BusinessDashboardPage";
import PublishBusinessPage from "./features/business/pages/PublishBusinessPage";
import EditBusinessPage from "./features/business/pages/EditBusinessPage";
import ManageBusinessServicesPage from "./features/business/pages/ManageBusinessServicesPage";
import ManageBusinessGalleryPage from "./features/business/pages/ManageBusinessGalleryPage";
import ManageBusinessServiceImagesPage from "./features/business/pages/ManageBusinessServiceImagesPage";
import BusinessServiceDetailPage from "./features/business/pages/BusinessServiceDetailPage";
import BusinessManagementPage from "./features/business/pages/BusinessManagementPage";
import ManageBusinessServiceOptionsPage from "./features/business/pages/ManageBusinessServiceOptionsPage";

import RegisterPage from "./features/auth/pages/RegisterPage";
import LoginPage from "./features/auth/pages/LoginPage";

import ProtectedRoute from "./components/ProtectedRoute";

export default function App() {
    return (
        <Routes>
            {/* Espacio del cliente */}
            <Route element={<ClientLayout />}>
                <Route path="/" element={<ClientDashboardPage />} />
                <Route path="/explorar" element={<ExplorePage />} />
                {/* Perfil público de cada negocio */}
                <Route
                    path="/negocios/:businessId"
                    element={<BusinessProfilePage />}
                />

                {/* Detalle público de cada servicio */}
                <Route
                    path="/negocios/:businessId/servicios/:offerId"
                    element={<BusinessServiceDetailPage />}
                />
                <Route element={<ProtectedRoute />}>
                    <Route path="/citas" element={<AppointmentPage />} />
                    <Route path="/perfil" element={<ClientProfilePage />} />
                </Route>
            </Route>

            {/* Espacio profesional: requiere sesión */}
            <Route
                element={
                    <ProtectedRoute
                        title="Accede al Modo Profesional"
                        message="Inicia sesión para registrar y administrar tus negocios en BeautyHub."
                    />
                }
            >
                <Route element={<BusinessLayout />}>
                    <Route
                        path="/profesional"
                        element={<BusinessDashboardPage />}
                    />
                    <Route
                        path="/profesional/negocios/nuevo"
                        element={<PublishBusinessPage />}
                    />
                    <Route
                        path="/profesional/negocios/:businessId"
                        element={<BusinessManagementPage />}
                    />
                    <Route
                        path="/profesional/negocios/:businessId/editar"
                        element={<EditBusinessPage />}
                    />
                    <Route
                        path="/profesional/negocios/:businessId/galeria"
                        element={<ManageBusinessGalleryPage />}
                    />
                    <Route
                        path="/profesional/negocios/:businessId/servicios"
                        element={<ManageBusinessServicesPage />}
                    />
                    <Route
                        path="/profesional/negocios/:businessId/servicios/:offerId"
                        element={<ManageBusinessServiceOptionsPage />}
                    />
                    <Route
                        path="/profesional/negocios/:businessId/servicios/:offerId/imagenes"
                        element={<ManageBusinessServiceImagesPage />}
                    />
                </Route>
            </Route>

            {/* Acceso público */}
            <Route path="/registro" element={<RegisterPage />} />
            <Route path="/login" element={<LoginPage />} />
        </Routes>
    );
}
