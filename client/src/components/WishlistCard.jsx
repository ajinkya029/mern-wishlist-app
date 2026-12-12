import { ExternalLink, Pencil, Trash2, Check, Circle, Tag } from "lucide-react";

const money = (item) =>
  item.price == null
    ? "No price set"
    : new Intl.NumberFormat("en-IN", {
        style: "currency",
        currency: item.currency || "INR",
        maximumFractionDigits: 0,
      }).format(item.price);
const categoryEmoji = {
  Electronics: "⌁",
  Books: "▤",
  Fashion: "◇",
  Lifestyle: "✳",
  Home: "⌂",
  Travel: "↗",
  Other: "✦",
};

export default function WishlistCard({ item, onEdit, onDelete, onToggle }) {
  return (
    <article className={`wish-card ${item.purchased ? "is-purchased" : ""}`}>
      <div className="card-topline">
        <span className="category-chip">
          <span>{categoryEmoji[item.category] || "✦"}</span>
          {item.category}
        </span>
        <span className={`priority priority-${item.priority.toLowerCase()}`}>
          {item.priority} priority
        </span>
      </div>
      <div className="wish-visual">
        {item.imageUrl ? (
          <img
            src={item.imageUrl}
            alt={item.title}
            onError={(e) => {
              e.currentTarget.style.display = "none";
            }}
          />
        ) : (
          <div className="visual-placeholder">
            <span>{categoryEmoji[item.category] || "✦"}</span>
            <small>A LITTLE SOMETHING</small>
          </div>
        )}
        {item.purchased && (
          <span className="purchased-stamp">
            <Check size={13} /> GOT IT
          </span>
        )}
      </div>
      <div className="wish-info">
        <div className="wish-title-row">
          <h3>{item.title}</h3>
          <strong className="wish-price">{money(item)}</strong>
        </div>
        {item.description && (
          <p className="wish-description">{item.description}</p>
        )}
        <div className="wish-actions">
          <button
            className={`status-button ${item.purchased ? "done" : ""}`}
            onClick={() => onToggle(item)}
          >
            {item.purchased ? <Check size={15} /> : <Circle size={15} />}{" "}
            {item.purchased ? "Purchased" : "Mark as got"}
          </button>
          <div className="action-group">
            {item.productUrl && (
              <a
                className="icon-button"
                href={item.productUrl}
                target="_blank"
                rel="noreferrer"
                title="Open product"
              >
                <ExternalLink size={16} />
              </a>
            )}
            <button
              className="icon-button"
              onClick={() => onEdit(item)}
              title="Edit"
            >
              <Pencil size={16} />
            </button>
            <button
              className="icon-button danger-hover"
              onClick={() => onDelete(item)}
              title="Delete"
            >
              <Trash2 size={16} />
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
