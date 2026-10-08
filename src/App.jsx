import { Routes, Route } from "react-router-dom";

import { ClientLayout } from "./layout/ClientLayout";

import ClientDashboard from "./features/client/pages/ClientDashboard";
import ClientProfile from "./features/profiles/pages/ClientProfile";
import ExplorePage from "./features/client/pages/ExplorePage";
import AppointmentPage from "./features/client/pages/AppointmentPage";

function App() {
    return (
        <Routes>
            {/* 1. GRUPO CLIENTE: Todas estas páginas tendrán la barra inferior automáticamente */}
            <Route element={<ClientLayout />}>
                <Route path="/" element={<ClientDashboard />} />
                <Route path="/explorar" element={<ExplorePage />} />
                <Route path="/citas" element={<AppointmentPage />} />
                <Route path="/perfil" element={<ClientProfile />} />
            </Route>

            {/* 2. PÁGINAS INDEPENDIENTES: Pantallas limpias a pantalla completa (Full Screen) */}

            {/* 3. GRUPO NEGOCIO: En el futuro puedes crear un <BusinessLayout /> con su propio menú lateral */}
        </Routes>
    );
}

export default App;
