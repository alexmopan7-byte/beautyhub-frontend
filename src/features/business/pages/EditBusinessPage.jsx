import { useParams } from "react-router-dom";
import EditBusinessForm from "../components/EditBusinessForm";

export default function EditBusinessPage() {
    const { businessId } = useParams();

    return <EditBusinessForm businessId={businessId} />;
}
