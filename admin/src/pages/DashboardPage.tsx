export default function DashboardPage() {
  const stats = [
    { label: 'Total Users', value: '0', change: '+0%', color: 'bg-blue-500' },
    { label: 'Active Handymen', value: '0', change: '+0%', color: 'bg-orange-500' },
    { label: 'Total Bookings', value: '0', change: '+0%', color: 'bg-green-500' },
    { label: 'Revenue (Fees)', value: '₱0', change: '+0%', color: 'bg-purple-500' },
  ];

  return (
    <div className="space-y-6 p-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Dashboard</h1>
        <p className="text-sm text-muted-foreground mt-1">
          Overview of your platform's performance.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <div key={stat.label} className="rounded-xl border bg-card p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium text-muted-foreground">{stat.label}</p>
              <div className={`h-2.5 w-2.5 rounded-full ${stat.color}`} />
            </div>
            <p className="mt-2 text-3xl font-bold">{stat.value}</p>
            <p className="mt-1 text-xs text-muted-foreground">{stat.change} from last month</p>
          </div>
        ))}
      </div>

      <div className="rounded-xl border bg-card p-6 shadow-sm">
        <h2 className="font-semibold mb-4">Recent Activity</h2>
        <p className="text-sm text-muted-foreground">
          No activity yet. Data will appear here as the platform grows.
        </p>
      </div>
    </div>
  );
}
