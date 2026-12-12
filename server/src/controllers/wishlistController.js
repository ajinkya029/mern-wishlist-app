import WishlistItem from "../models/WishlistItem.js";

const fields = [
  "title",
  "description",
  "category",
  "priority",
  "price",
  "currency",
  "imageUrl",
  "productUrl",
  "purchased",
];
const pick = (body) =>
  Object.fromEntries(
    fields
      .filter((key) => body[key] !== undefined)
      .map((key) => [key, body[key]]),
  );

export async function getItems(req, res, next) {
  try {
    const { search, category, status, sort = "newest" } = req.query;
    const filter = { user: req.user._id };
    if (category && category !== "All") filter.category = category;
    if (status === "active") filter.purchased = false;
    if (status === "purchased") filter.purchased = true;
    if (search)
      filter.$or = [
        { title: { $regex: search, $options: "i" } },
        { description: { $regex: search, $options: "i" } },
      ];
    const sortMap = {
      newest: { createdAt: -1 },
      oldest: { createdAt: 1 },
      priceLow: { price: 1 },
      priceHigh: { price: -1 },
    };
    const items = await WishlistItem.find(filter).sort(
      sortMap[sort] || sortMap.newest,
    );
    res.json({ items });
  } catch (err) {
    next(err);
  }
}

export async function getItem(req, res, next) {
  try {
    const item = await WishlistItem.findOne({
      _id: req.params.id,
      user: req.user._id,
    });
    if (!item)
      return res.status(404).json({ message: "Wishlist item not found." });
    res.json({ item });
  } catch (err) {
    next(err);
  }
}

export async function createItem(req, res, next) {
  try {
    if (!req.body.title?.trim())
      return res.status(400).json({ message: "Item title is required." });
    const item = await WishlistItem.create({
      ...pick(req.body),
      title: req.body.title.trim(),
      user: req.user._id,
    });
    res.status(201).json({ item });
  } catch (err) {
    next(err);
  }
}

export async function updateItem(req, res, next) {
  try {
    const item = await WishlistItem.findOneAndUpdate(
      { _id: req.params.id, user: req.user._id },
      pick(req.body),
      { new: true, runValidators: true },
    );
    if (!item)
      return res.status(404).json({ message: "Wishlist item not found." });
    res.json({ item });
  } catch (err) {
    next(err);
  }
}

export async function deleteItem(req, res, next) {
  try {
    const item = await WishlistItem.findOneAndDelete({
      _id: req.params.id,
      user: req.user._id,
    });
    if (!item)
      return res.status(404).json({ message: "Wishlist item not found." });
    res.json({ message: "Wishlist item deleted." });
  } catch (err) {
    next(err);
  }
}
