import { useState } from "react";

const CATEGORIES = [
  "Work",
  "Personal",
  "Urgent",
  "Educational",
  "Health",
  "Others",
];

const STATUSES = [
  { value: "pending", label: "Pending" },
  { value: "in_progress", label: "In progress" },
  { value: "completed", label: "Completed" },
];

// const EMPTY_FORM = {
//   title: "",
//   description: "",
//   category_id: "",
//   status: "pending",
//   due_date: "",
// };
const inputClass =
  "h-11 w-full rounded-lg border border-slate-400 bg-white px-3 text-base text-slate-900 placeholder:text-slate-500 sm:text-[15px] focus:border-indigo-600 focus:outline-none focus:ring-2 focus:ring-indigo-600/40";
const TaskForm = ({ initial, categories, onSave, onCancel }) => {
  const [form, setForm] = useState({
    title: "",
    description: "",
    category_id: categories?.[0]?.id || "",
    status: "pending",
    due_date: "",
    ...initial,
  });
  const [error, setError] = useState("");

  const set = (field) => (e) =>
    setForm((form) => ({ ...form, [field]: e.target.value }));

  const submit = (e) => {
    e.preventDefault();
    if (!form.title.trim()) {
      setError("Give your task a title.");
      return;
    }
    onSave({
      ...form,
      title: form.title.trim(),
      description: form.description.trim(),
    });
  };

  return (
    <form onSubmit={submit} noValidate className="flex flex-col gap-4">
      <div className="flex flex-col gap-1.5">
        <label htmlFor="t-title" className="text-sm font-medium">
          Title
        </label>
        <input
          id="t-title"
          autoFocus
          value={form.title}
          onChange={set("title")}
          placeholder="e.g. Prepare sprint report"
          aria-invalid={!!error}
          className={inputClass}
        />
        {error && <p className="text-sm text-red-700">{error}</p>}
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="t-desc" className="text-sm font-medium">
          Description{" "}
          <span className="font-normal text-slate-600">(optional)</span>
        </label>
        <textarea
          id="t-desc"
          rows={3}
          value={form.description}
          onChange={set("description")}
          className="w-full rounded-lg border border-slate-400 bg-white px-3 py-2.5 text-base focus:border-indigo-600 focus:outline-none focus:ring-2 focus:ring-indigo-600/40 sm:text-[15px]"
        />
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="flex flex-col gap-1.5">
          <label htmlFor="t-cat" className="text-sm font-medium">
            Category
          </label>
          <select
            id="t-cat"
            value={form.category_id}
            onChange={set("category_id")}
            className={inputClass}
          >
            {categories.map((category) => (
              <option key={category.id} value={category.id}>
                {category.name}
              </option>
            ))}
          </select>
        </div>
        <div className="flex flex-col gap-1.5">
          <label htmlFor="t-status" className="text-sm font-medium">
            Status
          </label>
          <select
            id="t-status"
            value={form.status}
            onChange={set("status")}
            className={inputClass}
          >
            {STATUSES.map((s) => (
              <option key={s.value} value={s.value}>
                {s.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="t-due" className="text-sm font-medium">
          Due date{" "}
          <span className="font-normal text-slate-600">(optional)</span>
        </label>
        <input
          id="t-due"
          type="date"
          value={form.due_date ? form.due_date.slice(0, 10) : ""}
          onChange={set("due_date")}
          className={inputClass}
        />
      </div>

      <div className="mt-2 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
        <button
          type="button"
          onClick={onCancel}
          className="h-11 rounded-lg cursor-pointer border border-slate-400 px-5 font-medium text-slate-800 hover:bg-slate-100"
        >
          Cancel
        </button>
        <button
          type="submit"
          className="h-11 w-full cursor-pointer rounded-lg bg-indigo-700 px-5 font-semibold text-white hover:bg-indigo-800 focus:outline-none sm:w-auto focus-visible:ring-2 focus-visible:ring-indigo-700 focus-visible:ring-offset-2"
        >
          Save task
        </button>
      </div>
    </form>
  );
};

export default TaskForm;
