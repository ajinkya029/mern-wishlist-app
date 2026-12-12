import { useState } from "react";
import {
  ArrowLeft,
  Link as LinkIcon,
  Image,
  DollarSign,
  AlignLeft,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

const initial = {
  title: "",
  description: "",
  category: "Electronics",
  priority: "Medium",
  price: "",
  currency: "INR",
  imageUrl: "",
  productUrl: "",
};
export default function WishlistForm({ item, onSaved }) {
  const [form, setForm] = useState(
    item ? { ...initial, ...item, price: item.price ?? "" } : initial,
  );
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);
  const navigate = useNavigate();
  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const submit = async (e) => {
    e.preventDefault();
    setError("");
    if (!form.title.trim()) return setError("Give your wish a name first.");
    setSaving(true);
    try {
      const payload = {
        ...form,
        title: form.title.trim(),
        price: form.price === "" ? null : Number(form.price),
      };
      if (item?._id) await api.put(`/wishlist/${item._id}`, payload);
      else await api.post("/wishlist", payload);
      onSaved?.();
      navigate("/");
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Could not save your item. Please try again.",
      );
    } finally {
      setSaving(false);
    }
  };
  return (
    <div className="form-page">
      <button className="back-link" onClick={() => navigate(-1)}>
        <ArrowLeft size={16} /> Back to wishlist
      </button>
      <div className="form-heading">
        <span className="eyebrow">MAKE ROOM FOR A WISH</span>
        <h1>{item ? "Edit your wish" : "Add something lovely."}</h1>
        <p>Keep the things you’re dreaming about, all in one place.</p>
      </div>
      <form className="wish-form" onSubmit={submit}>
        {error && <div className="form-error">{error}</div>}
        <label className="field full">
          <span>
            What’s on your wishlist? <b>*</b>
          </span>
          <input
            name="title"
            value={form.title}
            onChange={change}
            placeholder="e.g. A new pair of headphones"
            maxLength="120"
            required
          />
        </label>
        <label className="field full">
          <span>A few details</span>
          <textarea
            name="description"
            value={form.description}
            onChange={change}
            rows="3"
            placeholder="Why do you want it? Any details to remember?"
          />
        </label>
        <div className="form-grid">
          <label className="field">
            <span>Category</span>
            <select name="category" value={form.category} onChange={change}>
              {[
                "Electronics",
                "Books",
                "Fashion",
                "Lifestyle",
                "Home",
                "Travel",
                "Other",
              ].map((x) => (
                <option key={x}>{x}</option>
              ))}
            </select>
          </label>
          <label className="field">
            <span>How much do you love it?</span>
            <select name="priority" value={form.priority} onChange={change}>
              {["Low", "Medium", "High"].map((x) => (
                <option key={x}>{x}</option>
              ))}
            </select>
          </label>
        </div>
        <div className="form-grid">
          <label className="field">
            <span>Estimated price</span>
            <div className="input-with-icon">
              <DollarSign size={16} />
              <input
                type="number"
                name="price"
                value={form.price}
                onChange={change}
                min="0"
                step="0.01"
                placeholder="0.00"
              />
            </div>
          </label>
          <label className="field">
            <span>Currency</span>
            <select name="currency" value={form.currency} onChange={change}>
              {["INR", "USD", "EUR", "GBP"].map((x) => (
                <option key={x}>{x}</option>
              ))}
            </select>
          </label>
        </div>
        <label className="field full">
          <span>Product link</span>
          <div className="input-with-icon">
            <LinkIcon size={16} />
            <input
              name="productUrl"
              value={form.productUrl}
              onChange={change}
              placeholder="https://…"
            />
          </div>
        </label>
        <label className="field full">
          <span>
            Image URL <small>Optional</small>
          </span>
          <div className="input-with-icon">
            <Image size={16} />
            <input
              name="imageUrl"
              value={form.imageUrl}
              onChange={change}
              placeholder="Paste an image URL"
            />
          </div>
        </label>
        <div className="form-footer">
          <span>
            <b>*</b> Required field
          </span>
          <button className="primary-button" disabled={saving}>
            {saving ? "Saving…" : item ? "Save changes" : "Add to wishlist"}{" "}
            <span>↗</span>
          </button>
        </div>
      </form>
    </div>
  );
}
