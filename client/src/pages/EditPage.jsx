import { useEffect, useState } from "react";
import { useParams, Navigate } from "react-router-dom";
import api from "../services/api";
import WishlistForm from "../components/WishlistForm";
export default function EditPage() {
  const { id } = useParams();
  const [item, setItem] = useState(null);
  const [loading, setLoading] = useState(true);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    api
      .get(`/wishlist/${id}`)
      .then(({ data }) => setItem(data.item))
      .catch(() => setFailed(true))
      .finally(() => setLoading(false));
  }, [id]);
  if (loading)
    return (
      <div className="loading-state">
        <span className="spinner" /> Loading wish…
      </div>
    );
  if (failed || !item) return <Navigate to="/" replace />;
  return <WishlistForm item={item} />;
}
