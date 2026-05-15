export default function TransactionsPage() {
  return (
    <div className="space-y-6 p-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Transactions</h1>
        <p className="text-sm text-muted-foreground mt-1">
          Track payments and remittances.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {[
          { label: 'Total Collected', value: '₱0' },
          { label: 'Admin Fees', value: '₱0' },
          { label: 'Pending Remittances', value: '₱0' },
        ].map((card) => (
          <div key={card.label} className="rounded-xl border bg-card p-6 shadow-sm">
            <p className="text-sm font-medium text-muted-foreground">{card.label}</p>
            <p className="mt-2 text-3xl font-bold">{card.value}</p>
          </div>
        ))}
      </div>

      <div className="rounded-xl border bg-card shadow-sm">
        <div className="border-b px-6 py-4">
          <div className="flex items-center gap-4">
            <input
              type="search"
              placeholder="Search transactions..."
              className="flex h-9 w-64 rounded-lg border bg-background px-3 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
            />
            <select className="h-9 rounded-lg border bg-background px-3 text-sm">
              <option value="">All Payment Status</option>
              <option value="pending">Pending</option>
              <option value="paid">Paid</option>
              <option value="remitted">Remitted</option>
            </select>
          </div>
        </div>
        <div className="p-6 text-center">
          <p className="text-sm text-muted-foreground">No transactions yet.</p>
        </div>
      </div>
    </div>
  );
}
