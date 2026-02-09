import { Outlet } from 'react-router-dom';
import { Sidebar } from './Sidebar';

export function Layout() {
  return (
    <div className="flex min-h-screen font-sans bg-slate-50">
      <Sidebar />
      <main className="flex-1 ml-64 p-8 relative z-0">
        <Outlet />
      </main>
    </div>
  );
}
