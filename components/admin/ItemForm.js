import { useState } from "react";
import Icon, { icons } from "../Icon";
import { contentTypes, isList } from "../../lib/contentTypes";
import { request } from "./request";

const MAX_IMAGE_SIZE = 4 * 1024 * 1024;

const inputClass =
  "w-full bg-black/30 text-white rounded-lg px-4 py-3 outline-none border border-white/10 focus:border-yellow-400 transition-colors placeholder:text-white/30";

// "FaNode" -> "Node"
const iconLabel = (name) => name.replace(/^(Fa|Si|Md|Ri|TbBrand)(Outline)?/, "");

const ImageField = ({ id, value, onChange, onUploading }) => {
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");

  const upload = async (e) => {
    const file = e.target.files[0];
    e.target.value = "";
    if (!file) return;
    if (file.size > MAX_IMAGE_SIZE) {
      setError("This image is over 4 MB. Please choose a smaller one.");
      return;
    }
    setError("");
    setUploading(true);
    onUploading(true);
    try {
      const { url } = await request("/api/admin/upload", {
        method: "POST",
        headers: { "Content-Type": file.type },
        body: file,
      });
      onChange(url);
    } catch (err) {
      setError(err.message);
    }
    setUploading(false);
    onUploading(false);
  };

  return (
    <div>
      {value && (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={value} alt="" className="h-32 rounded-lg mb-3 object-cover" />
      )}
      <input
        id={id}
        type="file"
        accept="image/png,image/jpeg,image/webp,image/gif,image/avif"
        onChange={upload}
        disabled={uploading}
        className="block w-full text-sm text-white/70 file:mr-4 file:px-4 file:py-2 file:rounded-full file:border-0 file:bg-white/10 file:text-white hover:file:bg-white/20 file:cursor-pointer"
      />
      {uploading && <p className="text-sm mt-2">Uploading...</p>}
      {error && <p role="alert" className="text-sm mt-2 text-red-400">{error}</p>}
    </div>
  );
};

const IconField = ({ value, onChange, multiple }) => {
  const selected = multiple ? value : [value];

  const toggle = (name) => {
    if (!multiple) return onChange(name);
    onChange(
      value.includes(name) ? value.filter((icon) => icon !== name) : [...value, name]
    );
  };

  return (
    <div className="flex flex-wrap gap-2">
      {Object.keys(icons).map((name) => (
        <button
          key={name}
          type="button"
          title={iconLabel(name)}
          aria-label={iconLabel(name)}
          aria-pressed={selected.includes(name)}
          onClick={() => toggle(name)}
          className={`text-xl p-2 rounded-lg transition-colors ${
            selected.includes(name)
              ? "bg-yellow-400 text-black"
              : "bg-white/5 text-white/70 hover:bg-white/20"
          }`}
        >
          <Icon name={name} />
        </button>
      ))}
    </div>
  );
};

// Adds a new item, or edits `item` when it has an id.
const ItemForm = ({ type, item, categories, onSaved, onCancel }) => {
  const { fields } = contentTypes[type];
  const [values, setValues] = useState(() =>
    Object.fromEntries(
      fields.map((field) => {
        const value = item[field.name] ?? (isList(field) ? [] : "");
        return [field.name, field.kind === "lines" ? value.join("\n") : value];
      })
    )
  );
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const save = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError("");
    const body = { ...values };
    fields
      .filter((field) => field.kind === "lines")
      .forEach((field) => (body[field.name] = values[field.name].split("\n")));
    try {
      await request(`/api/admin/content/${type}${item.id ? `?id=${item.id}` : ""}`, {
        method: item.id ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      await onSaved();
    } catch (err) {
      setError(err.message);
      setSaving(false);
    }
  };

  const renderField = (field) => {
    const value = values[field.name];
    const onChange = (next) => setValues((prev) => ({ ...prev, [field.name]: next }));
    const inputProps = {
      id: field.name,
      value,
      required: field.required,
      placeholder: field.placeholder,
      onChange: (e) => onChange(e.target.value),
      className: inputClass,
    };

    switch (field.kind) {
      case "image":
        return (
          <ImageField id={field.name} value={value} onChange={onChange} onUploading={setUploading} />
        );
      case "icon":
      case "icons":
        return <IconField value={value} onChange={onChange} multiple={field.kind === "icons"} />;
      case "lines":
      case "textarea":
        return <textarea {...inputProps} rows={field.name === "description" ? 8 : 5} />;
      default:
        return <input {...inputProps} list={field.suggest ? "categories" : undefined} />;
    }
  };

  return (
    <form onSubmit={save} className="bg-black/20 border border-white/10 rounded-2xl p-6 space-y-5">
      <h2 className="text-xl font-semibold">{item.id ? "Edit item" : "Add new item"}</h2>

      {fields.map((field) => (
        <div key={field.name}>
          <label htmlFor={field.name} className="block text-sm text-white/70 mb-2">
            {field.label}
            {field.required && <span className="text-yellow-400"> *</span>}
          </label>
          {renderField(field)}
        </div>
      ))}
      <datalist id="categories">
        {categories.map((category) => (
          <option key={category} value={category} />
        ))}
      </datalist>

      {error && <p role="alert" className="text-red-400">{error}</p>}

      <div className="flex gap-3">
        <button
          type="submit"
          disabled={saving || uploading}
          className="bg-yellow-400 hover:bg-yellow-500 text-black font-medium px-6 py-3 rounded-lg transition-colors disabled:opacity-50"
        >
          {saving ? "Saving..." : "Save"}
        </button>
        <button
          type="button"
          onClick={onCancel}
          disabled={saving}
          className="bg-white/10 hover:bg-white/20 px-6 py-3 rounded-lg transition-colors"
        >
          Cancel
        </button>
      </div>
    </form>
  );
};

export default ItemForm;
