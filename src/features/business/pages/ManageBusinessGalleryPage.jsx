import { useParams } from "react-router-dom";
import BusinessGalleryManager from "../components/BusinessGalleryManager";

export default function ManageBusinessGalleryPage() {
    const { businessId } = useParams();

    return (
        <main>
            <BusinessGalleryManager businessId={businessId} />
        </main>
    );
}
