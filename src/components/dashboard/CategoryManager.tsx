"use client";

import { useEffect, useState, type FormEvent } from "react";
import {
  MdAdd,
  MdCategory,
  MdClose,
  MdDeleteOutline,
  MdEdit,
  MdListAlt,
  MdSync,
  MdWarningAmber,
} from "react-icons/md";
import { toast } from "react-toastify";
import {
  createCategory,
  deleteCategory,
  updateCategory,
} from "@/app/(dashboard)/admin/dashboard/category/actions";
import DashboardPageHeader from "@/components/dashboard/DashboardPageHeader";
import type { CategoryRecord } from "@/lib/category";

type CategoryManagerProps = {
  initialCategories: CategoryRecord[];
};

export default function CategoryManager({
  initialCategories,
}: CategoryManagerProps) {
  const [categories, setCategories] = useState(initialCategories);
  const [isFormModalOpen, setIsFormModalOpen] = useState(false);
  const [editingCategory, setEditingCategory] = useState<CategoryRecord | null>(
    null,
  );
  const [categoryToDelete, setCategoryToDelete] =
    useState<CategoryRecord | null>(null);
  const [categoryName, setCategoryName] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [deleteError, setDeleteError] = useState<string | null>(null);

  const isBusy = isSubmitting || isDeleting;

  useEffect(() => {
    if (!isFormModalOpen && !categoryToDelete) {
      return;
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape" && !isBusy) {
        setIsFormModalOpen(false);
        setCategoryToDelete(null);
        setFormError(null);
        setDeleteError(null);
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isFormModalOpen, categoryToDelete, isBusy]);

  function openAddModal() {
    setEditingCategory(null);
    setCategoryName("");
    setFormError(null);
    setIsFormModalOpen(true);
  }

  function openEditModal(category: CategoryRecord) {
    setEditingCategory(category);
    setCategoryName(category.category_name);
    setFormError(null);
    setIsFormModalOpen(true);
  }

  function closeFormModal() {
    if (isSubmitting) {
      return;
    }

    setIsFormModalOpen(false);
    setEditingCategory(null);
    setFormError(null);
  }

  function openDeleteModal(category: CategoryRecord) {
    setCategoryToDelete(category);
    setDeleteError(null);
  }

  function closeDeleteModal() {
    if (isDeleting) {
      return;
    }

    setCategoryToDelete(null);
    setDeleteError(null);
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const trimmedName = categoryName.trim();

    if (!trimmedName) {
      setFormError("Category name is required.");
      return;
    }

    setIsSubmitting(true);
    setFormError(null);

    const result = editingCategory
      ? await updateCategory(editingCategory._id, trimmedName)
      : await createCategory(trimmedName);

    if (!result.ok) {
      setFormError(result.message);
      toast.error(result.message || "Unable to save category.");
      setIsSubmitting(false);
      return;
    }

    if (editingCategory) {
      setCategories((current) =>
        current.map((category) =>
          category._id === editingCategory._id
            ? {
                ...category,
                ...result.category,
                _id: String(result.category._id ?? category._id),
              }
            : category,
        ),
      );
      toast.success("Category updated successfully.");
    } else {
      setCategories((current) => [
        ...current,
        {
          ...result.category,
          _id: String(result.category._id),
        },
      ]);
      toast.success("Category added successfully.");
    }

    setIsSubmitting(false);
    setIsFormModalOpen(false);
    setEditingCategory(null);
    setCategoryName("");
  }

  async function handleDelete() {
    if (!categoryToDelete) {
      return;
    }

    setIsDeleting(true);
    setDeleteError(null);

    const result = await deleteCategory(categoryToDelete._id);

    if (!result.ok) {
      setDeleteError(result.message);
      toast.error(result.message || "Unable to delete category.");
      setIsDeleting(false);
      return;
    }

    setCategories((current) =>
      current.filter((category) => category._id !== categoryToDelete._id),
    );
    toast.success("Category deleted successfully.");
    setIsDeleting(false);
    setCategoryToDelete(null);
  }

  const latestCategory =
    categories.length > 0
      ? categories[categories.length - 1].category_name
      : "—";

  return (
    <div className="flex flex-col gap-7">
      <DashboardPageHeader
        eyebrow="Admin Console"
        title="Category"
        description="Manage the marketplace categories used by buyers and sellers."
        action={
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex w-fit items-center gap-2 rounded-full border border-light-primary/20 bg-light-primary-container px-3.5 py-1.5 font-label text-label-lg text-light-on-primary-container">
              <MdCategory className="text-[18px]" aria-hidden="true" />
              <span>{categories.length} categories</span>
            </span>
            <button
              type="button"
              onClick={openAddModal}
              className="inline-flex w-fit items-center gap-2 rounded bg-light-primary px-4 py-2.5 font-label text-label-lg text-light-on-primary transition-colors duration-state-change hover:bg-light-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary/40"
            >
              <MdAdd className="text-[18px]" aria-hidden="true" />
              <span>Add category</span>
            </button>
          </div>
        }
      />

      <section className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <article className="rounded-lg border border-light-outline-variant bg-light-surface p-5 shadow-[0_1px_2px_rgba(6,78,59,0.05)]">
          <p className="font-body text-label-md text-light-on-surface-variant">
            Total categories
          </p>
          <p className="mt-1 font-headline text-headline-md text-light-on-surface tabular-nums">
            {categories.length}
          </p>
          <p className="mt-3 font-body text-label-md text-light-outline">
            Available to buyers and sellers
          </p>
        </article>
        <article className="rounded-lg border border-light-outline-variant bg-light-surface p-5 shadow-[0_1px_2px_rgba(6,78,59,0.05)]">
          <p className="font-body text-label-md text-light-on-surface-variant">
            Latest category
          </p>
          <p className="mt-1 truncate font-headline text-headline-md text-light-on-surface">
            {latestCategory}
          </p>
          <p className="mt-3 flex items-center gap-1 font-label text-label-md text-light-primary">
            <MdListAlt className="text-[16px]" aria-hidden="true" />
            <span>Most recently added</span>
          </p>
        </article>
        <article className="rounded-lg border border-light-outline-variant bg-light-surface p-5 shadow-[0_1px_2px_rgba(6,78,59,0.05)]">
          <p className="font-body text-label-md text-light-on-surface-variant">
            Category status
          </p>
          <p className="mt-1 font-headline text-headline-md text-light-on-surface">
            Active
          </p>
          <p className="mt-3 flex items-center gap-1 font-label text-label-md text-light-primary">
            <MdCategory className="text-[16px]" aria-hidden="true" />
            <span>Visible across the marketplace</span>
          </p>
        </article>
      </section>

      <section className="rounded-lg border border-light-outline-variant bg-light-surface shadow-[0_1px_2px_rgba(6,78,59,0.05)]">
        <div className="border-b border-light-outline-variant px-5 py-4">
          <h2 className="font-headline text-title-lg text-light-on-surface">
            Marketplace categories
          </h2>
          <p className="font-body text-label-md text-light-on-surface-variant">
            Categories currently available on Bechedaw.
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[560px] text-left">
            <thead className="border-b border-light-outline-variant bg-light-background font-label text-label-sm uppercase tracking-wide text-light-on-surface-variant">
              <tr>
                <th scope="col" className="px-5 py-3 font-label">
                  #
                </th>
                <th scope="col" className="px-5 py-3 font-label">
                  Category name
                </th>
                <th scope="col" className="px-5 py-3 text-right font-label">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-light-outline-variant font-body text-body-md">
              {categories.length === 0 ? (
                <tr>
                  <td
                    colSpan={3}
                    className="px-5 py-10 text-center text-light-on-surface-variant"
                  >
                    No categories yet. Add your first category to get started.
                  </td>
                </tr>
              ) : (
                categories.map((category, index) => (
                  <tr key={category._id}>
                    <td className="whitespace-nowrap px-5 py-3.5 font-mono text-label-md text-light-on-surface-variant tabular-nums">
                      {index + 1}
                    </td>
                    <td className="px-5 py-3.5 font-title text-label-lg text-light-on-surface">
                      {category.category_name}
                    </td>
                    <td className="whitespace-nowrap px-5 py-3.5 text-right">
                      <div className="inline-flex items-center justify-end gap-2">
                        <button
                          type="button"
                          onClick={() => openEditModal(category)}
                          aria-label={`Edit ${category.category_name}`}
                          className="inline-flex items-center gap-1.5 rounded border border-light-outline-variant bg-light-surface px-3 py-1.5 font-label text-label-lg text-light-on-surface transition-colors duration-state-change hover:border-light-primary hover:text-light-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary/40"
                        >
                          <MdEdit className="text-[16px]" aria-hidden="true" />
                          <span>Edit</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => openDeleteModal(category)}
                          aria-label={`Delete ${category.category_name}`}
                          className="inline-flex items-center gap-1.5 rounded border border-error/30 bg-error/10 px-3 py-1.5 font-label text-label-lg text-error transition-colors duration-state-change hover:bg-error/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-error/30"
                        >
                          <MdDeleteOutline
                            className="text-[16px]"
                            aria-hidden="true"
                          />
                          <span>Delete</span>
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </section>

      {isFormModalOpen ? (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              closeFormModal();
            }
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="category-form-title"
            className="w-full max-w-md rounded-lg border border-light-outline-variant bg-light-surface shadow-xl"
          >
            <div className="flex items-center justify-between gap-3 border-b border-light-outline-variant px-5 py-4">
              <div>
                <h2
                  id="category-form-title"
                  className="font-headline text-title-lg text-light-on-surface"
                >
                  {editingCategory ? "Edit category" : "Add category"}
                </h2>
                <p className="font-body text-label-md text-light-on-surface-variant">
                  {editingCategory
                    ? "Update the category name."
                    : "Create a new marketplace category."}
                </p>
              </div>
              <button
                type="button"
                onClick={closeFormModal}
                disabled={isSubmitting}
                aria-label="Close category dialog"
                className="flex h-9 w-9 items-center justify-center rounded border border-light-outline-variant text-light-on-surface-variant transition-colors duration-state-change hover:border-light-primary hover:text-light-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary/40 disabled:cursor-not-allowed disabled:opacity-60"
              >
                <MdClose className="text-[20px]" aria-hidden="true" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="flex flex-col gap-4 p-5">
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="category-name"
                  className="font-label text-label-lg text-light-on-surface"
                >
                  Category name
                </label>
                <input
                  id="category-name"
                  name="category_name"
                  type="text"
                  value={categoryName}
                  onChange={(event) => setCategoryName(event.target.value)}
                  placeholder="e.g. Electronics"
                  required
                  autoFocus
                  disabled={isSubmitting}
                  className="w-full rounded border border-light-outline-variant bg-light-background px-3 py-2.5 font-body text-body-md text-light-on-surface placeholder:text-light-outline transition-colors duration-state-change focus:border-light-primary focus:outline-none focus:ring-2 focus:ring-light-primary/20 disabled:cursor-not-allowed disabled:opacity-60"
                />
              </div>

              {formError ? (
                <p
                  role="alert"
                  className="rounded border border-error/20 bg-error/10 px-3 py-2 font-body text-label-md text-error"
                >
                  {formError}
                </p>
              ) : null}

              <div className="flex items-center justify-end gap-2.5 pt-1">
                <button
                  type="button"
                  onClick={closeFormModal}
                  disabled={isSubmitting}
                  className="rounded border border-light-outline-variant bg-light-surface px-4 py-2.5 font-label text-label-lg text-light-on-surface transition-colors duration-state-change hover:border-light-primary hover:text-light-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary/40 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex items-center gap-2 rounded bg-light-primary px-4 py-2.5 font-label text-label-lg text-light-on-primary transition-colors duration-state-change hover:bg-light-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary/40 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {isSubmitting ? (
                    <MdSync
                      className="animate-spin text-[18px]"
                      aria-hidden="true"
                    />
                  ) : editingCategory ? (
                    <MdEdit className="text-[18px]" aria-hidden="true" />
                  ) : (
                    <MdAdd className="text-[18px]" aria-hidden="true" />
                  )}
                  <span>
                    {isSubmitting
                      ? "Saving..."
                      : editingCategory
                        ? "Save changes"
                        : "Add category"}
                  </span>
                </button>
              </div>
            </form>
          </div>
        </div>
      ) : null}

      {categoryToDelete ? (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              closeDeleteModal();
            }
          }}
        >
          <div
            role="alertdialog"
            aria-modal="true"
            aria-labelledby="delete-category-title"
            aria-describedby="delete-category-description"
            className="w-full max-w-md rounded-lg border border-light-outline-variant bg-light-surface shadow-xl"
          >
            <div className="flex items-start gap-3 p-5">
              <span
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-error/10 text-error"
                aria-hidden="true"
              >
                <MdWarningAmber className="text-[22px]" />
              </span>
              <div className="min-w-0">
                <h2
                  id="delete-category-title"
                  className="font-headline text-title-lg text-light-on-surface"
                >
                  Delete category
                </h2>
                <p
                  id="delete-category-description"
                  className="mt-1 font-body text-body-md text-light-on-surface-variant"
                >
                  Are you sure you want to delete{" "}
                  <span className="font-title text-light-on-surface">
                    {categoryToDelete.category_name}
                  </span>
                  ? This action cannot be undone.
                </p>
              </div>
            </div>

            {deleteError ? (
              <p
                role="alert"
                className="mx-5 mb-4 rounded border border-error/20 bg-error/10 px-3 py-2 font-body text-label-md text-error"
              >
                {deleteError}
              </p>
            ) : null}

            <div className="flex items-center justify-end gap-2.5 border-t border-light-outline-variant px-5 py-4">
              <button
                type="button"
                onClick={closeDeleteModal}
                disabled={isDeleting}
                className="rounded border border-light-outline-variant bg-light-surface px-4 py-2.5 font-label text-label-lg text-light-on-surface transition-colors duration-state-change hover:border-light-primary hover:text-light-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary/40 disabled:cursor-not-allowed disabled:opacity-60"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleDelete}
                disabled={isDeleting}
                className="inline-flex items-center gap-2 rounded bg-error px-4 py-2.5 font-label text-label-lg text-on-error transition-colors duration-state-change hover:bg-error/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-error/40 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {isDeleting ? (
                  <MdSync
                    className="animate-spin text-[18px]"
                    aria-hidden="true"
                  />
                ) : (
                  <MdDeleteOutline
                    className="text-[18px]"
                    aria-hidden="true"
                  />
                )}
                <span>{isDeleting ? "Deleting..." : "Delete category"}</span>
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
