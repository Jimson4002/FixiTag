export default function ReportsPage() {
  return (
    <div className="space-y-6 p-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Reports</h1>
          <p className="text-sm text-muted-foreground mt-1">
            Analytics and downloadable reports.
          </p>
        </div>
        <button className="inline-flex h-9 items-center gap-2 rounded-lg border px-4 text-sm font-medium hover:bg-accent">
          Export
        </button>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <div className="rounded-xl border bg-card p-6 shadow-sm">
          <h3 className="font-semibold mb-4">Most Booked Services</h3>
          <p className="text-sm text-muted-foreground">No data available.</p>
        </div>
        <div className="rounded-xl border bg-card p-6 shadow-sm">
          <h3 className="font-semibold mb-4">Ratings Overview</h3>
          <p className="text-sm text-muted-foreground">No data available.</p>
        </div>
        <div className="rounded-xl border bg-card p-6 shadow-sm">
          <h3 className="font-semibold mb-4">Admin Fees</h3>
          <p className="text-sm text-muted-foreground">No data available.</p>
        </div>
        <div className="rounded-xl border bg-card p-6 shadow-sm">
          <h3 className="font-semibold mb-4">Sales Report</h3>
          <p className="text-sm text-muted-foreground">No data available.</p>
        </div>
      </div>
    </div>
  );
}
