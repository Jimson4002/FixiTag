export default function UsersPage() {
  return (
    <div className="space-y-6 p-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Users</h1>
          <p className="text-sm text-muted-foreground mt-1">
            Manage client and handyman accounts.
          </p>
        </div>
      </div>

      <div className="rounded-xl border bg-card shadow-sm">
        <div className="border-b px-6 py-4">
          <div className="flex items-center gap-4">
            <input
              type="search"
              placeholder="Search users..."
              className="flex h-9 w-64 rounded-lg border bg-background px-3 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
            />
            <select className="h-9 rounded-lg border bg-background px-3 text-sm">
              <option value="">All Roles</option>
              <option value="client">Client</option>
              <option value="handyman">Handyman</option>
              <option value="admin">Admin</option>
            </select>
          </div>
        </div>
        <div className="p-6 text-center">
          <p className="text-sm text-muted-foreground">No users found.</p>
        </div>
      </div>
    </div>
  );
}
