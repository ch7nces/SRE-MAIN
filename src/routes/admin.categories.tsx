
import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState, type FormEvent } from "react";
import { supabase } from "@/integrations/supabase/client";
import {
  ArrowLeft,
  Plus,
  Pencil,
  Trash2,
  X,
  Loader2,
  Tags,
  RefreshCw,
} from "lucide-react";

export const Route = createFileRoute("/admin/categories")({
  component: CategoriesPage,
});

type CategoryType = "project" | "product" | "general";

type Category = {
  id: string;
  name_en: string;
  name_hi: string;
  slug: string;
  category_type: CategoryType;
  description_en: string | null;
  description_hi: string | null;
  is_active: boolean;
  sort_order: number;
};

const emptyForm = {
  name_en: "",
  name_hi: "",
  slug: "",
  category_type: "project" as CategoryType,
  description_en: "",
  description_hi: "",
  is_active: true,
  sort_order: 0,
};

function makeSlug(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function CategoriesPage() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  async function loadCategories() {
    setLoading(true);
    setError("");

    const { data, error } = await (supabase as any)
      .from("categories")
      .select("*")
      .order("sort_order", { ascending: true })
      .order("created_at", { ascending: false });

    if (error) {
      setError(error.message);
      setCategories([]);
    } else {
      setCategories((data ?? []) as Category[]);
    }

    setLoading(false);
  }

  useEffect(() => {
    loadCategories();
  }, []);

  function updateField(
    field: keyof typeof emptyForm,
    value: string | boolean | number,
  ) {
    setForm((current) => {
      const updated = { ...current, [field]: value };

      if (field === "name_en" && !editingId) {
        updated.slug = makeSlug(String(value));
      }

      return updated;
    });
  }

  function startEdit(category: Category) {
    setEditingId(category.id);
    setForm({
      name_en: category.name_en,
      name_hi: category.name_hi,
      slug: category.slug,
      category_type: category.category_type,
      description_en: category.description_en ?? "",
      description_hi: category.description_hi ?? "",
      is_active: category.is_active,
      sort_order: category.sort_order,
    });
    setError("");
    setSuccess("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function resetForm() {
    setEditingId(null);
    setForm(emptyForm);
    setError("");
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSaving(true);
    setError("");
    setSuccess("");

    const payload = {
      name_en: form.name_en.trim(),
      name_hi: form.name_hi.trim(),
      slug: makeSlug(form.slug),
      category_type: form.category_type,
      description_en: form.description_en.trim() || null,
      description_hi: form.description_hi.trim() || null,
      is_active: form.is_active,
      sort_order: Number(form.sort_order) || 0,
    };

    if (!payload.name_en || !payload.name_hi || !payload.slug) {
      setError("English name, Hindi name aur slug required hain.");
      setSaving(false);
      return;
    }

    const query = (supabase as any).from("categories");

    const result = editingId
      ? await query.update(payload).eq("id", editingId)
      : await query.insert(payload);

    if (result.error) {
      setError(result.error.message);
      setSaving(false);
      return;
    }

    setSuccess(editingId ? "Category updated." : "Category created.");
    resetForm();
    await loadCategories();
    setSaving(false);
  }

  async function deleteCategory(category: Category) {
    const confirmed = window.confirm(
      `Delete "${category.name_en}"? If projects or products use this category, deletion may be blocked.`,
    );

    if (!confirmed) return;

    setError("");
    setSuccess("");

    const { error } = await (supabase as any)
      .from("categories")
      .delete()
      .eq("id", category.id);

    if (error) {
      setError(
        `Delete failed: ${error.message}. Is category ko use karne wale projects/products pehle reassign karo.`,
      );
      return;
    }

    setSuccess("Category deleted.");
    await loadCategories();
  }

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border bg-card">
        <div className="mx-auto flex max-w-6xl items-center gap-3 px-5 py-4">
          <a
            href="/admin"
            className="rounded-lg border border-border p-2 text-foreground hover:bg-muted"
            aria-label="Back to dashboard"
          >
            <ArrowLeft className="size-4" />
          </a>
          <div className="flex items-center gap-2">
            <Tags className="size-5 text-primary" />
            <div>
              <h1 className="font-bold text-foreground">Categories</h1>
              <p className="text-xs text-muted-foreground">
                Website content management
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={loadCategories}
            className="ml-auto rounded-lg border border-border p-2 text-foreground hover:bg-muted"
            aria-label="Refresh categories"
          >
            <RefreshCw className="size-4" />
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-8 px-5 py-8">
        <section>
          <div className="mb-4">
            <h2 className="text-xl font-bold text-foreground">
              {editingId ? "Edit category" : "Add new category"}
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Category names website par English aur Hindi dono me available rahenge.
            </p>
          </div>

          <form
            onSubmit={handleSubmit}
            className="space-y-5 rounded-xl border border-border bg-card p-5 sm:p-6"
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-2 block text-sm font-medium text-foreground">
                  English name *
                </label>
                <input
                  required
                  value={form.name_en}
                  onChange={(e) => updateField("name_en", e.target.value)}
                  placeholder="Residential Projects"
                  className="h-11 w-full rounded-lg border border-input bg-background px-3 text-sm"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-foreground">
                  Hindi name *
                </label>
                <input
                  required
                  value={form.name_hi}
                  onChange={(e) => updateField("name_hi", e.target.value)}
                  placeholder="आवासीय परियोजनाएं"
                  className="h-11 w-full rounded-lg border border-input bg-background px-3 text-sm"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-foreground">
                  URL slug *
                </label>
                <input
                  required
                  value={form.slug}
                  onChange={(e) => updateField("slug", e.target.value)}
                  placeholder="residential-projects"
                  className="h-11 w-full rounded-lg border border-input bg-background px-3 text-sm"
                />
                <p className="mt-1 text-xs text-muted-foreground">
                  English letters, numbers aur hyphens only.
                </p>
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-foreground">
                  Category type *
                </label>
                <select
                  value={form.category_type}
                  onChange={(e) =>
                    updateField("category_type", e.target.value)
                  }
                  className="h-11 w-full rounded-lg border border-input bg-background px-3 text-sm"
                >
                  <option value="project">Project</option>
                  <option value="product">Product</option>
                  <option value="general">General</option>
                </select>
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-foreground">
                  English description
                </label>
                <textarea
                  rows={3}
                  value={form.description_en}
                  onChange={(e) =>
                    updateField("description_en", e.target.value)
                  }
                  className="w-full rounded-lg border border-input bg-background p-3 text-sm"
                  placeholder="Describe this category..."
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-foreground">
                  Hindi description
                </label>
                <textarea
                  rows={3}
                  value={form.description_hi}
                  onChange={(e) =>
                    updateField("description_hi", e.target.value)
                  }
                  className="w-full rounded-lg border border-input bg-background p-3 text-sm"
                  placeholder="इस श्रेणी का विवरण..."
                />
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-6">
              <label className="flex items-center gap-2 text-sm text-foreground">
                <input
                  type="checkbox"
                  checked={form.is_active}
                  onChange={(e) =>
                    updateField("is_active", e.target.checked)
                  }
                />
                Active category
              </label>

              <label className="flex items-center gap-3 text-sm text-foreground">
                Sort order
                <input
                  type="number"
                  value={form.sort_order}
                  onChange={(e) =>
                    updateField("sort_order", Number(e.target.value))
                  }
                  className="h-10 w-24 rounded-lg border border-input bg-background px-3"
                />
              </label>
            </div>

            {error && (
              <p className="rounded-lg bg-destructive/10 p-3 text-sm text-destructive">
                {error}
              </p>
            )}

            {success && (
              <p className="rounded-lg bg-green-500/10 p-3 text-sm text-green-700">
                {success}
              </p>
            )}

            <div className="flex flex-wrap gap-3">
              <button
                type="submit"
                disabled={saving}
                className="inline-flex h-11 items-center gap-2 rounded-lg bg-primary px-5 text-sm font-semibold text-primary-foreground disabled:opacity-60"
              >
                {saving ? (
                  <Loader2 className="size-4 animate-spin" />
                ) : (
                  <Plus className="size-4" />
                )}
                {editingId ? "Save changes" : "Create category"}
              </button>

              {editingId && (
                <button
                  type="button"
                  onClick={resetForm}
                  className="inline-flex h-11 items-center gap-2 rounded-lg border border-border px-4 text-sm text-foreground hover:bg-muted"
                >
                  <X className="size-4" />
                  Cancel edit
                </button>
              )}
            </div>
          </form>
        </section>

        <section>
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h2 className="text-xl font-bold text-foreground">
                Existing categories
              </h2>
              <p className="mt-1 text-sm text-muted-foreground">
                {categories.length} categories found
              </p>
            </div>
          </div>

          {loading ? (
            <div className="flex justify-center rounded-xl border border-border p-10">
              <Loader2 className="size-6 animate-spin text-primary" />
            </div>
          ) : categories.length === 0 ? (
            <div className="rounded-xl border border-dashed border-border p-10 text-center">
              <Tags className="mx-auto mb-3 size-8 text-muted-foreground" />
              <p className="font-medium text-foreground">
                No categories yet
              </p>
              <p className="mt-1 text-sm text-muted-foreground">
                Create your first category using the form above.
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {categories.map((category) => (
                <article
                  key={category.id}
                  className="flex flex-col gap-4 rounded-xl border border-border bg-card p-4 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="font-semibold text-foreground">
                        {category.name_en}
                      </h3>
                      <span className="rounded-full bg-muted px-2 py-1 text-xs text-muted-foreground">
                        {category.category_type}
                      </span>
                      <span
                        className={`rounded-full px-2 py-1 text-xs ${
                          category.is_active
                            ? "bg-green-500/10 text-green-700"
                            : "bg-muted text-muted-foreground"
                        }`}
                      >
                        {category.is_active ? "Active" : "Inactive"}
                      </span>
                    </div>
                    <p className="mt-1 text-sm text-muted-foreground">
                      {category.name_hi} · /{category.slug}
                    </p>
                    <p className="mt-1 text-xs text-muted-foreground">
                      Sort order: {category.sort_order}
                    </p>
                  </div>

                  <div className="flex shrink-0 gap-2">
                    <button
                      type="button"
                      onClick={() => startEdit(category)}
                      className="inline-flex items-center gap-2 rounded-lg border border-border px-3 py-2 text-sm text-foreground hover:bg-muted"
                    >
                      <Pencil className="size-4" />
                      Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => deleteCategory(category)}
                      className="inline-flex items-center gap-2 rounded-lg border border-destructive/30 px-3 py-2 text-sm text-destructive hover:bg-destructive/5"
                    >
                      <Trash2 className="size-4" />
                      Delete
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}
