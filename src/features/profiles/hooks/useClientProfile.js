import { useState, useEffect } from "react";
// Importamos el archivo de datos ficticios que creamos en el paso anterior
import { userMock } from "../../../mocks/userMock";

export function useClientProfile() {
    // 1. ESTADOS LOCALES
    // Guardará la información del usuario una vez se "descargue"
    const [profileData, setProfileData] = useState(null);
    // Indicará si la aplicación está buscando los datos (true) o si ya terminó (false)
    const [isLoading, setIsLoading] = useState(true);
    // Guardará un mensaje de error si algo sale mal en el proceso
    const [error, setError] = useState(null);

    // 2. EFECTO DE CARGA (Simulación de API)
    // useEffect ejecuta el código que tiene dentro justo cuando la página se monta en pantalla
    useEffect(() => {
        // Definimos una función asíncrona interna para simular la petición de red
        const fetchProfile = async () => {
            try {
                // Simulamos un retraso de red de 1.2 segundos (1200 milisegundos)
                // Esto te permitirá probar cómo se ve tu app mientras "carga" los datos
                await new Promise((resolve) => setTimeout(resolve, 1200));

                // Si todo sale bien, guardamos los datos del mock en nuestro estado
                setProfileData(userMock);
            } catch (err) {
                // Si ocurre un fallo, capturamos el error y lo guardamos
                setError("No se pudo cargar la información del perfil.");
            } finally {
                // Tanto si funciona como si falla, el proceso de carga ha terminado
                setIsLoading(false);
            }
        };

        // Ejecutamos la función que acabamos de declarar arriba
        fetchProfile();
    }, []); // El array vacío [] asegura que esto solo corra UNA vez al abrir la pantalla

    // 3. RETORNO DE VALORES
    // Devolvemos los estados para que el componente visual pueda reaccionar a ellos
    return {
        setProfileData,
        profileData,
        isLoading,
        error,
    };
}
