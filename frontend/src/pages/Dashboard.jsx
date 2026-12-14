import { useEffect, useMemo, useState } from "react";
import Modal from "../components/Dashboard/Modal";
import TaskForm from "../components/Dashboard/TaskForm";
import StatCard from "../components/Dashboard/StatCard";
import TaskCard from "../components/Dashboard/TaskCard";
import {
  getCategories,
  getAllTask,
  createTask,
  updateTask,
  deleteTask,
} from "../services/taskService";
import DeleteModal from "../components/Dashboard/DeleteModal";
import { useAuth } from "../context/AuthContext";
import { LogOut } from "lucide-react";
import { toast } from "react-toastify";

const STATUSES = [
  { value: "pending", label: "Pending" },
  { value: "in_progress", label: "In progress" },
  { value: "completed", label: "Completed" },
];

const toISODate = (d) => d.toISOString().slice(0, 10);
const daysFromNow = (n) => {
  const d = new Date();
  d.setDate(d.getDate() + n);
  return toISODate(d);
};

const EMPTY_FORM = {
  title: "",
  description: "",
  category: "",
  status: "pending",
  dueDate: "",
};

const inputClass =
  "h-11 w-full rounded-lg border border-slate-400 bg-white px-3 text-base text-slate-900 placeholder:text-slate-500 sm:text-[15px] placeholder:text-slate-500 focus:border-indigo-600 focus:outline-none focus:ring-2 focus:ring-indigo-600/40";

export default function Dashboard() {
  const { logout } = useAuth();
  const [tasks, setTasks] = useState([]);
  const [categories, setCategories] = useState([]);
  const [categoryFilter, setCategoryFilter] = useState("all");

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [search, setSearch] = useState("");

  const [editing, setEditing] = useState(null);
  const [deleting, setDeleting] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setError("");
        setLoading(true);

        const [taskResponse, categoryResponse] = await Promise.all([
          getAllTask(),
          getCategories(),
        ]);
        setTasks(taskResponse.data);
        setCategories(categoryResponse.data);
      } catch (error) {
        console.log("Api Error", error);
        setError(error.response?.data?.message || "Failed to Load Task");
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const visibleTasks = useMemo(() => {
    const taskList = Array.isArray(tasks) ? tasks : [];
    const q = search.trim().toLowerCase();

    return taskList.filter(
      (t) =>
        (categoryFilter === "all" ||
          String(t.category_id) === categoryFilter) &&
        (statusFilter === "all" || t.status === statusFilter) &&
        (!q ||
          (t.title || "").toLowerCase().includes(q) ||
          (t.description || "").toLowerCase().includes(q)),
    );
  }, [tasks, categoryFilter, statusFilter, search]);

  const stats = useMemo(() => {
    const taskList = Array.isArray(tasks) ? tasks : [];

    return {
      total: taskList.length,
      pending: taskList.filter((task) => task.status === "pending").length,
      progress: taskList.filter((task) => task.status === "in_progress").length,
      done: taskList.filter((task) => task.status === "completed").length,
    };
  }, [tasks]);

  const filtersActive =
    categoryFilter !== "all" || statusFilter !== "all" || search.trim() !== "";

  const handleSave = async (data) => {
    try {
      const taskData = {
        ...data,
        category_id: Number(data.category_id),
      };
      if (editing === "new") {
        const response = await createTask(taskData);

        if (response?.message) {
          toast.success(response?.message);
        }

        const newTask = response?.data?.data ?? response.data;

        setTasks((prev) => [newTask, ...prev]);
      } else {
        const response = await updateTask(editing.id, taskData);
        if (response?.message) {
          toast.success(response?.message);
        }
        const updatedTask = response.data.data ?? response.data;

        setTasks((prev) =>
          prev.map((task) => (task.id === editing.id ? updatedTask : task)),
        );
      }
      setEditing(null);
    } catch (error) {
      console.log("Error in save task", error);
      toast.error(error.response?.data?.message || "Failed to save task.");
      setError(error.response?.data?.message || "Failed to save task.");
    }
  };

  const handleDelete = async (id) => {
    try {
      const taskId = typeof id === "object" ? id.id : id;

      const response = await deleteTask(taskId);
      if (response?.success) {
        toast.success(response?.message);
      }

      setTasks((prev) => prev.filter((task) => task.id !== id));

      setDeleting(null);
    } catch (error) {
      console.log("Error in delete Task", error);
      toast.error(error.response?.data?.message || "Failed to delete task");
      setError(error.response?.data?.message || "Failed to delete task");
    }
  };

  const handleToggle = async (task) => {
    const status = task.status === "completed" ? "pending" : "completed";

    try {
      const response = await updateTask(task.id, {
        title: task.title,
        description: task.description,
        category_id: task.category_id,
        status: status,
        due_date: task.due_date,
      });
      if (response?.success) {
        toast.success(response?.message);
      }
      const updatedTask = response.data.data ?? response.data;

      setTasks((prev) => prev.map((t) => (t.id === task.id ? updatedTask : t)));
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to update status");
      console.error("Status Update Error:", error.response?.data || error);
      setError(error.response?.data?.message || "Failed to update status.");
    }
  };

  const clearFilters = () => {
    setCategoryFilter("all");
    setStatusFilter("all");
    setSearch("");
  };

  return (
    <div className="min-h-screen bg-stone-50 text-slate-900">
      {/* Top bar */}
      <header className="sticky top-0 z-10 border-b border-slate-200 bg-white">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
          <div className="flex items-center gap-2.5 text-lg font-bold text-indigo-950">
            <svg
              width="28"
              height="28"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <rect x="3" y="3" width="18" height="18" rx="5" />
              <path d="M8 12.5l3 3 5-6" />
            </svg>
            TaskFlow
          </div>
          <button
            type="button"
            onClick={logout}
            className=" flex item-center cursor-pointer justify-center gap-2 rounded-lg px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-red-100"
          >
            Log out <LogOut size={18} />
          </button>
        </div>
      </header>
      {loading && (
        <p className="py-10 text-center text-slate-600">Loading tasks...</p>
      )}

      {error && (
        <p className="my-4 rounded-lg bg-red-100 p-4 text-red-700">{error}</p>
      )}
      <main className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-8">
        {/* Title + create */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-bold sm:text-3xl">My tasks</h1>
            <p className="mt-1 text-[15px] text-slate-600">
              Stay on top of what needs doing.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setEditing("new")}
            className="h-11 cursor-pointer rounded-lg bg-indigo-700 px-5 font-semibold text-white hover:bg-indigo-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-700 focus-visible:ring-offset-2"
          >
            + New task
          </button>
        </div>

        {/* Stats */}
        <div className="mt-6 grid grid-cols-3 gap-3 sm:gap-4">
          <StatCard label="Total" value={stats.total} />
          <StatCard label="Pending" value={stats.pending} />
          <StatCard label="In progress" value={stats.progress} />
          <StatCard label="Completed" value={stats.done} />
        </div>

        {/* Filters */}
        <div className="mt-6 grid grid-cols-2 gap-3 lg:grid-cols-[1fr_auto_auto_auto]">
          <div className="col-span-2 lg:col-span-1">
            <label htmlFor="f-search" className="sr-only">
              Search tasks
            </label>
            <input
              id="f-search"
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search tasks"
              className={inputClass}
            />
          </div>
          <div>
            <label htmlFor="f-cat" className="sr-only">
              Filter by category
            </label>
            <select
              id="f-cat"
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className={`${inputClass} lg:w-44`}
            >
              <option value="all">All categories</option>
              {categories.map((category) => (
                <option key={category.id} value={category.id}>
                  {category.name}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="f-status" className="sr-only">
              Filter by status
            </label>
            <select
              id="f-status"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className={`${inputClass} lg:w-44`}
            >
              <option value="all">All statuses</option>
              {STATUSES.map((s) => (
                <option key={s.value} value={s.value}>
                  {s.label}
                </option>
              ))}
            </select>
          </div>
          {filtersActive && (
            <button
              type="button"
              onClick={clearFilters}
              className="col-span-2 cursor-pointer h-11 rounded-lg px-4 text-sm font-medium text-indigo-700 hover:bg-indigo-50 lg:col-span-1"
            >
              Clear filters
            </button>
          )}
        </div>

        {/* Task list */}
        <p className="mt-6 text-sm text-slate-600" aria-live="polite">
          Showing {visibleTasks?.length ?? 0} of {tasks?.length ?? 0} tasks
        </p>

        {visibleTasks?.length > 0 ? (
          <ul className="mt-3 grid grid-cols-1 items-start gap-3 lg:grid-cols-2">
            {visibleTasks.map((task) => (
              <TaskCard
                key={task.id}
                task={task}
                categories={categories}
                onToggle={handleToggle}
                onEdit={setEditing}
                onDelete={() => setDeleting(task)}
              />
            ))}
          </ul>
        ) : (
          <div className="mt-3 rounded-xl border border-dashed border-slate-400 bg-white px-6 py-12 text-center">
            <p className="font-semibold">
              {tasks?.length === 0
                ? "No tasks yet"
                : "No tasks match your filters"}
            </p>
            <p className="mt-1 text-sm text-slate-600">
              {tasks?.length === 0
                ? "Create your first task to get started."
                : "Try a different category, status or search."}
            </p>
            {tasks?.length === 0 ? (
              <button
                type="button"
                onClick={() => setEditing("new")}
                className="mt-5 h-11 rounded-lg bg-indigo-700 px-5 font-semibold text-white hover:bg-indigo-800"
              >
                + New task
              </button>
            ) : (
              <button
                type="button"
                onClick={clearFilters}
                className="mt-4 text-sm font-medium text-indigo-700 hover:underline"
              >
                Clear filters
              </button>
            )}
          </div>
        )}
      </main>

      {/* Create / edit modal */}
      {editing && (
        <Modal
          title={editing === "new" ? "New task" : "Edit task"}
          onClose={() => setEditing(null)}
        >
          <TaskForm
            initial={
              editing === "new" ? EMPTY_FORM : { ...EMPTY_FORM, ...editing }
            }
            categories={categories}
            onSave={handleSave}
            onCancel={() => setEditing(null)}
          />
        </Modal>
      )}

      {/* Delete confirmation */}
      {deleting && (
        <DeleteModal
          setDeleting={setDeleting}
          handleDelete={handleDelete}
          deleting={deleting}
        />
      )}
    </div>
  );
}
