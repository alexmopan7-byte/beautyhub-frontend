import { Link, useParams } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

import BusinessServiceImageManager from "../components/BusinessServiceImageManager";
import styles from "./ManageBusinessServiceImagesPage.module.css";

export default function ManageBusinessServiceImagesPage() {
    const { businessId, offerId } = useParams();

    return (
        <main className={styles.page}>
            <div className={styles.container}>
                <Link
                    to={`/profesional/negocios/${businessId}/servicios`}
                    className={styles.backLink}
                >
                    <ArrowLeft size={18} />
                    Volver a mis servicios
                </Link>

                <BusinessServiceImageManager
                    businessId={businessId}
                    offerId={offerId}
                />
            </div>
        </main>
    );
}
