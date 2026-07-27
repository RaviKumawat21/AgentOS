import { Bot, Building2, LayoutDashboard, Users } from 'lucide-react';
import type { ReactNode } from 'react';

export type AppTab = 'dashboard' | 'organizations' | 'users' | 'planner';

type NavItem = {
  id: AppTab;
  label: string;
  icon: typeof LayoutDashboard;
};

const navItems: NavItem[] = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'organizations', label: 'Organizations', icon: Building2 },
  { id: 'users', label: 'Users', icon: Users },
  { id: 'planner', label: 'Agent Planner', icon: Bot },
];

interface AppShellProps {
  activeTab: AppTab;
  onTabChange: (tab: AppTab) => void;
  children: ReactNode;
}

export function AppShell({ activeTab, onTabChange, children }: AppShellProps) {
  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100">
      <div className="mx-auto flex min-h-screen w-full max-w-[1600px] flex-col lg:flex-row">
        <aside className="border-b border-zinc-800 bg-zinc-950/90 px-5 py-6 backdrop-blur xl:w-72 lg:border-b-0 lg:border-r">
          <div className="mb-10 flex items-center gap-3 px-1">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-500 via-violet-500 to-fuchsia-500 shadow-glow">
              <Bot className="h-6 w-6 text-white" />
            </div>
            <div>
              <div className="text-lg font-semibold tracking-tight text-white">AgentOS</div>
              <div className="text-sm text-zinc-500">Multi-agent AI OS</div>
            </div>
          </div>

          <nav className="space-y-2">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;

              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onTabChange(item.id)}
                  className={`flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left text-sm transition ${
                    isActive
                      ? 'bg-indigo-500/15 text-white ring-1 ring-inset ring-indigo-500/30'
                      : 'text-zinc-400 hover:bg-zinc-900 hover:text-zinc-100'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  {item.label}
                </button>
              );
            })}
          </nav>

          <div className="mt-8 rounded-2xl border border-zinc-800 bg-zinc-900/70 p-4 text-sm text-zinc-400">
            Demo mode is public. Connect a high-level goal, generate a plan, and show the multi-agent handoff live.
          </div>
        </aside>

        <main className="flex-1 px-4 py-5 sm:px-6 lg:px-8 lg:py-8">{children}</main>
      </div>
    </div>
  );
}