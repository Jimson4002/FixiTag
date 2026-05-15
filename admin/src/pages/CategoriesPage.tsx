import { useState } from 'react';

export default function CategoriesPage() {
  const [showForm, setShowForm] = useState(false);

  return (
    <div className="space-y-6 p-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Categories</h1>
          <p className="text-sm text-muted-foreground mt-1">
            Manage service categories.
          </p>
        </div>
        <button
          onClick={() => setShowForm(!showForm)}
          className="inline-flex h-9 items-center gap-2 rounded-lg bg-primary px-4 text-sm font-medium text-primary-foreground hover:bg-primary/90"
        >
          Add Category
        </button>
      </div>

      {showForm && (
        <div className="rounded-xl border bg-card p-6 shadow-sm">
          <h3 className="font-semibold mb-4">New Category</h3>
          <div className="space-y-4 max-w-md">
            <div>
              <label className="text-sm font-medium">Name</label>
              <input className="mt-1.5 flex h-9 w-full rounded-lg border bg-background px-3 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-ring" />
            </div>
            <div>
              <label className="text-sm font-medium">Description</label>
              <textarea className="mt-1.5 flex w-full rounded-lg border bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-ring" rows={3} />
            </div>
            <div className="flex gap-3">
              <button className="inline-flex h-9 items-center rounded-lg bg-primary px-4 text-sm font-medium text-primary-foreground hover:bg-primary/90">
                Save
              </button>
              <button
                onClick={() => setShowForm(false)}
                className="inline-flex h-9 items-center rounded-lg border px-4 text-sm font-medium hover:bg-accent"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="rounded-xl border bg-card shadow-sm">
        <div className="p-6 text-center">
          <p className="text-sm text-muted-foreground">No categories yet.</p>
        </div>
      </div>
    </div>
  );
}
