import { adminOnly } from "../../../../lib/auth";
import { createItem, deleteItem, reorderItems, updateItem } from "../../../../lib/content";
import { contentTypes, parseItem } from "../../../../lib/contentTypes";

const isId = (id) => Number.isInteger(id) && id > 0 && id < 2 ** 31;

// POST adds an item, PUT edits one, DELETE removes one, PATCH saves a new order.
export default adminOnly(async (req, res) => {
  const { type } = req.query;
  if (!Object.hasOwn(contentTypes, type)) {
    return res.status(404).json({ error: "Unknown content type." });
  }

  const id = Number(req.query.id);
  const needsId = req.method === "PUT" || req.method === "DELETE";
  if (needsId && !isId(id)) return res.status(400).json({ error: "Invalid id." });

  if (req.method === "POST" || req.method === "PUT") {
    const { values, error } = parseItem(type, req.body);
    if (error) return res.status(400).json({ error });
    if (req.method === "POST") {
      await createItem(type, values);
    } else if (!(await updateItem(type, id, values))) {
      return res.status(404).json({ error: "This item no longer exists." });
    }
  } else if (req.method === "DELETE") {
    await deleteItem(type, id);
  } else if (req.method === "PATCH") {
    const order = req.body?.order;
    if (!Array.isArray(order) || !order.every(isId)) {
      return res.status(400).json({ error: "Invalid order." });
    }
    await reorderItems(type, order);
  } else {
    return res.status(405).json({ error: "Method not allowed." });
  }

  // Rebuild the public page now. If that fails, it still refreshes by itself
  // within a minute (see `revalidate` in the pages).
  try {
    await res.revalidate(contentTypes[type].page);
  } catch (error) {
    console.error("Could not refresh the page:", error);
  }
  res.status(200).json({ ok: true });
});
