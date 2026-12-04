import { useState } from "react";
import Head from "next/head";
import { useRouter } from "next/router";
import { HiArrowDown, HiArrowUp, HiPencil, HiPlus, HiTrash } from "react-icons/hi2";
import ItemForm from "../../components/admin/ItemForm";
import { request } from "../../components/admin/request";
import Icon from "../../components/Icon";
import { isAdmin } from "../../lib/auth";
import { getContent, hasDatabase } from "../../lib/content";
import { contentTypes } from "../../lib/contentTypes";

const json = (method, body) => ({
  method,
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify(body),
});

const Login = ({ onLogin }) => {
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      await request("/api/admin/session", json("POST", { password }));
      await onLogin();
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <form
      onSubmit={submit}
      className="max-w-sm mx-auto mt-32 bg-black/20 border border-white/10 rounded-2xl p-8 space-y-5"
    >
      <h1 className="text-2xl font-semibold">
        Admin <span className="text-yellow-400">login</span>
      </h1>
      <div>
        <label htmlFor="password" className="block text-sm text-white/70 mb-2">
          Password
        </label>
        <input
          id="password"
          type="password"
          autoComplete="current-password"
          required
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full bg-black/30 rounded-lg px-4 py-3 outline-none border border-white/10 focus:border-yellow-400"
        />
      </div>
      {error && <p role="alert" className="text-red-400">{error}</p>}
      <button
        type="submit"
        className="w-full bg-yellow-400 hover:bg-yellow-500 text-black font-medium py-3 rounded-lg"
      >
        Log in
      </button>
    </form>
  );
};

const IconButton = ({ label, children, ...props }) => (
  <button
    type="button"
    title={label}
    aria-label={label}
    className="p-2 rounded-lg bg-white/5 hover:bg-yellow-400 hover:text-black transition-colors disabled:opacity-30 disabled:pointer-events-none"
    {...props}
  >
    {children}
  </button>
);

const Dashboard = ({ content, refresh }) => {
  const [type, setType] = useState("projects");
  const [editing, setEditing] = useState(null); // the item in the form, {} for a new one
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const items = content[type];

  const run = async (url, options) => {
    setBusy(true);
    setError("");
    try {
      await request(url, options);
      await refresh();
    } catch (err) {
      setError(err.message);
    }
    setBusy(false);
  };

  const move = (index, step) => {
    const order = items.map((item) => item.id);
    [order[index], order[index + step]] = [order[index + step], order[index]];
    run(`/api/admin/content/${type}`, json("PATCH", { order }));
  };

  const remove = (item) => {
    if (window.confirm(`Delete "${item.title}"? This can't be undone.`)) {
      run(`/api/admin/content/${type}?id=${item.id}`, { method: "DELETE" });
    }
  };

  const openTab = (next) => {
    setType(next);
    setEditing(null);
    setError("");
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-10">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-2xl font-semibold">
          Portfolio <span className="text-yellow-400">admin</span>
        </h1>
        <div className="flex gap-5 text-sm text-white/70">
          <a href={contentTypes[type].page} target="_blank" rel="noreferrer" className="hover:text-yellow-400">
            View page
          </a>
          <button
            type="button"
            onClick={() => run("/api/admin/session", { method: "DELETE" })}
            className="hover:text-yellow-400"
          >
            Log out
          </button>
        </div>
      </div>

      <div className="flex flex-wrap gap-2 mb-8">
        {Object.entries(contentTypes).map(([key, { label }]) => (
          <button
            key={key}
            type="button"
            onClick={() => openTab(key)}
            className={`px-4 py-2 rounded-full text-sm transition-colors ${
              key === type
                ? "bg-yellow-400 text-black font-medium"
                : "bg-white/10 text-white/70 hover:bg-white/20"
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {error && <p role="alert" className="text-red-400 mb-4">{error}</p>}

      {editing ? (
        <ItemForm
          key={`${type}-${editing.id}`}
          type={type}
          item={editing}
          categories={[...new Set(items.map((item) => item.category).filter(Boolean))]}
          onSaved={async () => {
            await refresh();
            setEditing(null);
          }}
          onCancel={() => setEditing(null)}
        />
      ) : (
        <>
          <button
            type="button"
            onClick={() => setEditing({})}
            className="flex items-center gap-2 bg-yellow-400 hover:bg-yellow-500 text-black font-medium px-5 py-3 rounded-lg mb-6"
          >
            <HiPlus /> Add new
          </button>

          <ul className="space-y-3">
            {items.map((item, index) => (
              <li
                key={item.id}
                className="flex items-center gap-4 bg-black/20 border border-white/10 rounded-xl p-4"
              >
                {item.image && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={item.image} alt="" className="w-16 h-12 rounded object-cover" />
                )}
                {item.icon && (
                  <span className="text-2xl text-yellow-400">
                    <Icon name={item.icon} />
                  </span>
                )}
                <div className="flex-1 min-w-0">
                  <div className="font-medium truncate">{item.title}</div>
                  <div className="text-sm text-white/50 truncate">
                    {[item.category, item.date, item.stage].filter(Boolean).join(" · ")}
                  </div>
                </div>
                <div className="flex gap-2">
                  <IconButton label="Move up" disabled={busy || index === 0} onClick={() => move(index, -1)}>
                    <HiArrowUp />
                  </IconButton>
                  <IconButton
                    label="Move down"
                    disabled={busy || index === items.length - 1}
                    onClick={() => move(index, 1)}
                  >
                    <HiArrowDown />
                  </IconButton>
                  <IconButton label="Edit" disabled={busy} onClick={() => setEditing(item)}>
                    <HiPencil />
                  </IconButton>
                  <IconButton label="Delete" disabled={busy} onClick={() => remove(item)}>
                    <HiTrash />
                  </IconButton>
                </div>
              </li>
            ))}
          </ul>
          {items.length === 0 && <p>Nothing here yet.</p>}
        </>
      )}
    </div>
  );
};

const Admin = ({ setupNeeded, content }) => {
  const router = useRouter();
  const refresh = () => router.replace("/admin"); // runs getServerSideProps again

  return (
    <>
      <Head>
        <title>Admin</title>
        <meta name="robots" content="noindex" />
        <link rel="icon" type="image/png" href="/favicon.png" />
      </Head>
      <div className="h-screen overflow-y-auto custom-scrollbar bg-primary text-white">
        {setupNeeded ? (
          <div className="max-w-lg mx-auto mt-32 px-4">
            <h1 className="text-2xl font-semibold mb-4">Setup needed</h1>
            <p>
              These environment variables are missing: {setupNeeded.join(", ")}. See the README for
              the setup steps.
            </p>
          </div>
        ) : content ? (
          <Dashboard content={content} refresh={refresh} />
        ) : (
          <Login onLogin={refresh} />
        )}
      </div>
    </>
  );
};

export async function getServerSideProps({ req }) {
  const setupNeeded = [
    !process.env.ADMIN_PASSWORD && "ADMIN_PASSWORD",
    !hasDatabase() && "DATABASE_URL",
  ].filter(Boolean);
  if (setupNeeded.length > 0) return { props: { setupNeeded } };
  if (!isAdmin(req)) return { props: {} };

  const entries = await Promise.all(
    Object.keys(contentTypes).map(async (type) => [type, await getContent(type)])
  );
  return { props: { content: Object.fromEntries(entries) } };
}

export default Admin;
