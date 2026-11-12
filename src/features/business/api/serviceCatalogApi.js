import { apiRequest } from "../../../api/httpClient";

// Consultar el catálogo oficial de servicios.
export function getServiceCatalogRequest() {
    return apiRequest("/services/catalog", {
        method: "GET",
    });
}
