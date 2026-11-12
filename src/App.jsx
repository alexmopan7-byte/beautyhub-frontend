import { Routes, Route } from "react-router-dom";

import { ClientLayout } from "./layout/ClientLayout";
import { BusinessLayout } from "./layout/BusinessLayout";

import ClientDashboard from "./features/client/pages/ClientDashboard";
import ExplorePage from "./features/client/pages/ExplorePage";
import AppointmentPage from "./features/client/pages/AppointmentPage";
import ClientProfile from "./features/profiles/pages/ClientProfile";
import BusinessProfile from "./features/profiles/pages/BusinessProfile";

import BusinessDashboard from "./features/business/pages/BusinessDashboard";
import PublishBusinessPage from "./features/business/pages/PublishBusinessPage";
import EditBusinessPage from "./features/business/pages/EditBusinessPage";
import ManageBusinessServicesPage from "./features/business/pages/ManageBusinessServicesPage";
import ServiceCatalogTestPage from "./features/business/pages/ServiceCatalogTestPage";
import ManageBusinessGalleryPage from "./features/business/pages/ManageBusinessGalleryPage";
import ManageBusinessServiceImagesPage from "./features/business/pages/ManageBusinessServiceImagesPage";

import RegisterPage from "./features/auth/pages/RegisterPage";
import LoginPage from "./features/auth/pages/LoginPage";
import ProtectedRoute from "./components/ProtectedRoute";

export default function App() {
    return (
        <Routes>
            {/* Espacio del cliente */}
            <Route element={<ClientLayout />}>
                <Route path="/" element={<ClientDashboard />} />
                <Route path="/explorar" element={<ExplorePage />} />
                {/* Perfil público de cada negocio */}
                <Route
                    path="/negocios/:businessId"
                    element={<BusinessProfile />}
                />
                <Route element={<ProtectedRoute />}>
                    <Route path="/citas" element={<AppointmentPage />} />
                    <Route path="/perfil" element={<ClientProfile />} />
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
                        element={<BusinessDashboard />}
                    />
                    <Route
                        path="/profesional/negocios/nuevo"
                        element={<PublishBusinessPage />}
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
                        path="/profesional/negocios/:businessId/servicios/:offerId/imagenes"
                        element={<ManageBusinessServiceImagesPage />}
                    />
                    <Route
                        path="/profesional/prueba-catalogo"
                        element={<ServiceCatalogTestPage />}
                    />
                </Route>
            </Route>

            {/* Acceso público */}
            <Route path="/registro" element={<RegisterPage />} />
            <Route path="/login" element={<LoginPage />} />
        </Routes>
    );
}
