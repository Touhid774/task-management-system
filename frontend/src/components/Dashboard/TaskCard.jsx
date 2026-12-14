import React from "react";

const toISODate = (d) => d.toISOString().slice(0, 10);

const todayISO = () => toISODate(new Date());

const STATUSES = [
  { value: "pending", label: "Pending" },
  { value: "in_progress", label: "In progress" },
  { value: "completed", label: "Completed" },
];
const STATUS_STYLES = {
  pending: "bg-slate-100 text-slate-700",
  in_progress: "bg-amber-100 text-amber-900",
  completed: "bg-emerald-100 text-emerald-800",
};
const statusLabel = (value) => STATUSES.find((s) => s.value === value)?.label;

const formatDate = (iso) =>
  new Date(`${iso}T00:00:00`).toLocaleDateString(undefined, {
    month: "short",
    day: "numeric",
    year: "numeric",
  });

const TaskCard = ({ task, categories, onToggle, onEdit, onDelete }) => {
  const done = task.status === "completed";
  const overdue = !done && task.due_date && task.due_date < todayISO();
  return (
    <li className="grid grid-cols-[auto_1fr] gap-x-3 gap-y-1 rounded-xl border border-slate-200 bg-white p-4 sm:grid-cols-[auto_1fr_auto] sm:gap-x-4">
      <button
        type="button"
        onClick={() => onToggle(task)}
        aria-label={
          done
            ? `Mark "${task.title}" as not completed`
            : `Mark "${task.title}" as completed`
        }
        aria-pressed={done}
        className={`relative mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 focus-visible:ring-offset-2 ${
          done
            ? "border-emerald-600 bg-emerald-600 text-white"
            : "border-slate-400 text-transparent hover:border-indigo-600 hover:text-indigo-300"
        }`}
      >
        <svg
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M5 12.5l4.5 4.5L19 7.5" />
        </svg>
      </button>

      <div className="min-w-0 flex-1">
        <h3
          className={`break-words font-semibold ${done ? "text-slate-500 line-through" : "text-slate-900"}`}
        >
          {task.title}
        </h3>
        {task.description && (
          <p className="mt-1 break-words text-sm text-slate-600">
            {task.description}
          </p>
        )}
        <div className="mt-3 flex flex-wrap items-center gap-2 text-xs font-medium">
          <span className="rounded-full bg-indigo-50 px-2.5 py-1 text-indigo-800">
            {categories.find((category) => category.id === task.category_id)
              ?.name || UnCatecorize}
          </span>
          <span
            className={`rounded-full px-2.5 py-1 ${STATUS_STYLES[task.status]}`}
          >
            {statusLabel(task.status)}
          </span>
          {task.due_date && (
            <p>
              Due Date: {new Date(task.due_date).toLocaleDateString("en-GB")}
            </p>
          )}
        </div>
      </div>

      <div className="col-start-2 flex gap-1 border-t border-slate-100 pt-2 sm:col-start-3 sm:row-start-1 sm:items-start sm:border-0 sm:pt-0">
        <button
          type="button"
          onClick={() => onEdit(task)}
          className="rounded-md cursor-pointer px-3 py-2 text-sm font-medium text-indigo-700 hover:bg-indigo-50"
          aria-label={`Edit "${task.title}"`}
        >
          Edit
        </button>
        <button
          type="button"
          onClick={onDelete}
          className="rounded-md cursor-pointer px-3 py-2 text-sm font-medium text-red-700 hover:bg-red-50"
          aria-label={`Delete "${task.title}"`}
        >
          Delete
        </button>
      </div>
    </li>
  );
};

export default TaskCard;
