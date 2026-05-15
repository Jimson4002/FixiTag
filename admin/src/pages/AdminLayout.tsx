import { useState } from 'react';
import { Outlet, useNavigate, useLocation } from 'react-router-dom';
import { useAdminAuthStore } from '../stores/authStore';
import { logoutAdmin } from '../services/firebase';
import { cn } from '../lib/utils';

const navigation = [
  { name: 'Dashboard', href: '/dashboard', icon: 'home' },
  { name: 'Users', href: '/users', icon: 'users' },
  { name: 'Categories', href: '/categories', icon: 'grid' },
  { name: 'Skills', href: '/skills', icon: 'tool' },
  { name: 'Transactions', href: '/transactions', icon: 'credit-card' },
  { name: 'Reports', href: '/reports', icon: 'bar-chart' },
];

const iconMap: Record<string, string> = {
  home: 'home',
  users: 'group',
  grid: 'category',
  tool: 'build',
  'credit-card': 'payments',
  'bar-chart': 'bar_chart',
};

export default function AdminLayout() {
  const admin = useAdminAuthStore((s) => s.admin);
  const setAdmin = useAdminAuthStore((s) => s.setAdmin);
  const navigate = useNavigate();
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLogout = async () => {
    await logoutAdmin();
    setAdmin(null);
    navigate('/login');
  };

  return (
    <div className="flex min-h-screen">
      {/* Sidebar */}
      <aside className="hidden w-64 flex-col border-r bg-card md:flex">
        <div className="flex h-14 items-center gap-2 border-b px-4">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
            <span className="text-sm font-bold text-primary-foreground">FT</span>
          </div>
          <span className="font-semibold">FIXITAG Admin</span>
        </div>

        <nav className="flex-1 space-y-1 p-3">
          {navigation.map((item) => (
            <button
              key={item.href}
              onClick={() => navigate(item.href)}
              className={cn(
                'flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors',
                location.pathname === item.href
                  ? 'bg-primary text-primary-foreground'
                  : 'text-muted-foreground hover:bg-accent hover:text-foreground'
              )}
            >
              <span className="material-symbols-outlined text-xl">{iconMap[item.icon]}</span>
              {item.name}
            </button>
          ))}
        </nav>

        <div className="border-t p-4">
          <div className="flex items-center gap-3">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-xs font-bold text-primary">
              {admin?.displayName?.charAt(0)?.toUpperCase() ?? 'A'}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium truncate">{admin?.displayName}</p>
              <p className="text-xs text-muted-foreground">{admin?.email}</p>
            </div>
          </div>
          <button
            onClick={handleLogout}
            className="mt-3 flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm text-muted-foreground hover:bg-accent"
          >
            <span className="material-symbols-outlined text-lg">logout</span>
            Logout
          </button>
        </div>
      </aside>

      {/* Mobile header */}
      <div className="flex flex-1 flex-col">
        <header className="flex h-14 items-center gap-3 border-b bg-card px-4 md:hidden">
          <button onClick={() => setMobileOpen(!mobileOpen)} className="text-muted-foreground">
            <span className="material-symbols-outlined">menu</span>
          </button>
          <span className="font-semibold">FIXITAG Admin</span>
        </header>

        {/* Mobile nav */}
        {mobileOpen && (
          <div className="border-b bg-card md:hidden">
            <nav className="space-y-1 p-3">
              {navigation.map((item) => (
                <button
                  key={item.href}
                  onClick={() => {
                    navigate(item.href);
                    setMobileOpen(false);
                  }}
                  className={cn(
                    'flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium',
                    location.pathname === item.href
                      ? 'bg-primary text-primary-foreground'
                      : 'text-muted-foreground hover:bg-accent'
                  )}
                >
                  {item.name}
                </button>
              ))}
              <button
                onClick={handleLogout}
                className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm text-destructive hover:bg-destructive/10"
              >
                Logout
              </button>
            </nav>
          </div>
        )}

        {/* Main content */}
        <main className="flex-1 overflow-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
