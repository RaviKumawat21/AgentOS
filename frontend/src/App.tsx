import { useEffect, useState } from 'react';
import { listOrganizations } from './api/organizations';
import { listUsers } from './api/users';
import { AppShell, type AppTab } from './components/AppShell';
import { Button } from './components/Ui';
import { DashboardPage } from './pages/DashboardPage';
import { OrganizationsPage } from './pages/OrganizationsPage';
import { PlannerPage } from './pages/PlannerPage';
import { UsersPage } from './pages/UsersPage';
import type { Organization } from './types/organization';
import type { User } from './types/user';

export default function App() {
  const [activeTab, setActiveTab] = useState<AppTab>('planner');
  const [organizations, setOrganizations] = useState<Organization[]>([]);
  const [users, setUsers] = useState<User[]>([]);
  const [bootstrapError, setBootstrapError] = useState<string | null>(null);

  useEffect(() => {
    let mounted = true;

    void Promise.all([listOrganizations(), listUsers()])
      .then(([orgs, existingUsers]) => {
        if (!mounted) return;
        setOrganizations(orgs);
        setUsers(existingUsers);
      })
      .catch((error) => {
        if (!mounted) return;
        setBootstrapError(error instanceof Error ? error.message : 'Failed to load initial demo data');
      });

    return () => {
      mounted = false;
    };
  }, []);

  const content = {
    dashboard: <DashboardPage organizations={organizations} users={users} onGoPlanner={() => setActiveTab('planner')} />,
    organizations: <OrganizationsPage />,
    users: <UsersPage />,
    planner: <PlannerPage />,
  }[activeTab];

  return (
    <AppShell activeTab={activeTab} onTabChange={setActiveTab}>
      <div className="space-y-5">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="text-sm uppercase tracking-[0.24em] text-zinc-500">AgentOS Demo Console</div>
            <h1 className="mt-2 text-3xl font-semibold tracking-tight text-white">
              {activeTab === 'dashboard' ? 'Dashboard' : activeTab === 'organizations' ? 'Organizations' : activeTab === 'users' ? 'Users' : 'Agent Planner'}
            </h1>
          </div>
          <Button type="button" onClick={() => setActiveTab('planner')} className="sm:w-auto">
            Open Planner
          </Button>
        </div>

        {bootstrapError ? (
          <div className="rounded-2xl border border-amber-500/30 bg-amber-500/10 px-4 py-3 text-sm text-amber-200">
            Demo data load issue: {bootstrapError}
          </div>
        ) : null}

        {content}
      </div>
    </AppShell>
  );
}