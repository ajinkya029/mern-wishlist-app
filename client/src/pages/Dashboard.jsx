import { useEffect, useMemo, useState } from "react";
import {
  Plus,
  Search,
  SlidersHorizontal,
  Sparkles,
  Heart,
  CheckCircle2,
  CircleDashed,
  ArrowUpDown,
} from "lucide-react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import api from "../services/api";
import WishlistCard from "../components/WishlistCard";

export default function Dashboard() {
  const { user } = useAuth();
  const [items, setItems] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [status, setStatus] = useState("all");
  const [sort, setSort] = useState("newest");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const load = async () => {
    try {
      setError("");
      const { data } = await api.get("/wishlist");
      setItems(data.items);
    } catch (err) {
      setError(err.response?.data?.message || "Could not load your wishlist.");
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    load();
  }, []);
  const categories = useMemo(
    () => ["All", ...new Set(items.map((x) => x.category))],
    [items],
  );
  const filtered = useMemo(
    () =>
      items
        .filter((item) => {
          const matchesSearch = `${item.title} ${item.description}`
            .toLowerCase()
            .includes(search.toLowerCase());
          return (
            matchesSearch &&
            (category === "All" || item.category === category) &&
            (status === "all" ||
              (status === "active" ? !item.purchased : item.purchased))
          );
        })
        .sort((a, b) =>
          sort === "oldest"
            ? new Date(a.createdAt) - new Date(b.createdAt)
            : sort === "priceLow"
              ? (a.price ?? Infinity) - (b.price ?? Infinity)
              : sort === "priceHigh"
                ? (b.price ?? -1) - (a.price ?? -1)
                : new Date(b.createdAt) - new Date(a.createdAt),
        ),
    [items, search, category, status, sort],
  );
  const purchased = items.filter((x) => x.purchased).length;
  const remove = async (item) => {
    if (!window.confirm(`Remove "${item.title}" from your wishlist?`)) return;
    try {
      await api.delete(`/wishlist/${item._id}`);
      setItems((prev) => prev.filter((x) => x._id !== item._id));
    } catch (err) {
      setError(err.response?.data?.message || "Could not delete item.");
    }
  };
  const toggle = async (item) => {
    try {
      const { data } = await api.put(`/wishlist/${item._id}`, {
        purchased: !item.purchased,
      });
      setItems((prev) => prev.map((x) => (x._id === item._id ? data.item : x)));
    } catch (err) {
      setError(err.response?.data?.message || "Could not update item.");
    }
  };
  return (
    <div className="dashboard">
      <div className="top-greeting">
        <div>
          <span className="eyebrow">YOUR PERSONAL COLLECTION</span>
          <h1>
            Little things, <em>big feelings.</em>
          </h1>
          <p>
            Hey {user?.name?.split(" ")[0]}, here's what you're dreaming about.
          </p>
        </div>
        <Link className="primary-button add-button" to="/new">
          <Plus size={18} /> Add a wish
        </Link>
      </div>
      <div className="stats-row">
        <div className="stat-card">
          <span className="stat-icon lavender">
            <Heart size={18} />
          </span>
          <div>
            <strong>{items.length}</strong>
            <small>Total wishes</small>
          </div>
          <span className="stat-decoration">✳</span>
        </div>
        <div className="stat-card">
          <span className="stat-icon peach">
            <CircleDashed size={18} />
          </span>
          <div>
            <strong>{items.length - purchased}</strong>
            <small>Still dreaming</small>
          </div>
          <span className="stat-decoration">↗</span>
        </div>
        <div className="stat-card">
          <span className="stat-icon mint">
            <CheckCircle2 size={18} />
          </span>
          <div>
            <strong>{purchased}</strong>
            <small>Wishes come true</small>
          </div>
          <span className="stat-decoration">✳</span>
        </div>
      </div>
      <div className="collection-heading">
        <div>
          <span className="eyebrow">THE GOOD STUFF</span>
          <h2>
            Your wishlist <span>({filtered.length})</span>
          </h2>
        </div>
        <div className="collection-note">
          <Sparkles size={15} /> Someday starts somewhere.
        </div>
      </div>
      <div className="toolbar">
        <div className="search-box">
          <Search size={17} />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Find a little something…"
          />
        </div>
        <div className="filter-wrap">
          <SlidersHorizontal size={16} />
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            {categories.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
        </div>
        <div className="filter-wrap">
          <select value={status} onChange={(e) => setStatus(e.target.value)}>
            <option value="all">All wishes</option>
            <option value="active">Still dreaming</option>
            <option value="purchased">Purchased</option>
          </select>
        </div>
        <div className="filter-wrap sort-wrap">
          <ArrowUpDown size={15} />
          <select value={sort} onChange={(e) => setSort(e.target.value)}>
            <option value="newest">Newest first</option>
            <option value="oldest">Oldest first</option>
            <option value="priceLow">Price: low to high</option>
            <option value="priceHigh">Price: high to low</option>
          </select>
        </div>
      </div>
      {error && <div className="form-error dashboard-error">{error}</div>}
      {loading ? (
        <div className="loading-state">
          <span className="spinner" /> Gathering your wishes…
        </div>
      ) : filtered.length ? (
        <div className="wish-grid">
          {filtered.map((item) => (
            <WishlistCard
              key={item._id}
              item={item}
              onEdit={() => {
                window.location.href = `/edit/${item._id}`;
              }}
              onDelete={remove}
              onToggle={toggle}
            />
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <div className="empty-art">
            <Heart size={34} />
            <span>✳</span>
          </div>
          <h3>
            {items.length
              ? "Nothing in this corner."
              : "Your wishlist is a blank canvas."}
          </h3>
          <p>
            {items.length
              ? "Try changing your filters or search for something else."
              : "That first wish is always a good place to start."}
          </p>
          {!items.length && (
            <Link className="primary-button" to="/new">
              <Plus size={17} /> Add your first wish
            </Link>
          )}
        </div>
      )}
      <footer className="page-footer">
        MADE FOR ALL THE THINGS YOU’RE LOOKING FORWARD TO <span>✳</span>
      </footer>
    </div>
  );
}
