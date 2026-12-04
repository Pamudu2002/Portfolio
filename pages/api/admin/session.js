import { checkPassword, endSession, startSession } from "../../../lib/auth";

// POST logs in, DELETE logs out.
export default function handler(req, res) {
  if (req.method === "POST") {
    if (!checkPassword(req.body?.password)) {
      return res.status(401).json({ error: "Wrong password." });
    }
    startSession(res);
    return res.status(200).json({ ok: true });
  }
  if (req.method === "DELETE") {
    endSession(res);
    return res.status(200).json({ ok: true });
  }
  res.status(405).json({ error: "Method not allowed." });
}
