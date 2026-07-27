import { ArrowRight, Building2, UserRound } from 'lucide-react';
import { type Organization } from '../types/organization';
import { type User } from '../types/user';
import { Badge, Button, Card, CardBody, SectionTitle } from '../components/Ui';

interface DashboardPageProps {
  organizations: Organization[];
  users: User[];
  onGoPlanner: () => void;
}

export function DashboardPage({ organizations, users, onGoPlanner }: DashboardPageProps) {
  return (
    <div className="space-y-6">
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        <Card>
          <CardBody>
            <div className="flex items-center justify-between">
              <div>
                <div className="text-sm text-zinc-400">Organizations</div>
                <div className="mt-2 text-3xl font-semibold text-white">{organizations.length}</div>
              </div>
              <Building2 className="h-8 w-8 text-indigo-400" />
            </div>
          </CardBody>
        </Card>
        <Card>
          <CardBody>
            <div className="flex items-center justify-between">
              <div>
                <div className="text-sm text-zinc-400">Users</div>
                <div className="mt-2 text-3xl font-semibold text-white">{users.length}</div>
              </div>
              <UserRound className="h-8 w-8 text-violet-400" />
            </div>
          </CardBody>
        </Card>
        <Card className="md:col-span-2 xl:col-span-1">
          <CardBody>
            <SectionTitle>Quick demo path</SectionTitle>
            <p className="mt-2 text-sm leading-6 text-zinc-400">
              Use Agent Planner to turn a business goal into a multi-agent execution plan with human approval built in.
            </p>
            <Button className="mt-4 w-full" onClick={onGoPlanner}>
              Open Agent Planner <ArrowRight className="h-4 w-4" />
            </Button>
          </CardBody>
        </Card>
      </div>

      <Card>
        <CardBody>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <SectionTitle>What AgentOS does</SectionTitle>
              <p className="mt-2 max-w-2xl text-sm leading-6 text-zinc-400">
                Orchestrator plans the work, specialist agents collaborate, and humans approve only when needed.
              </p>
            </div>
            <Badge>Demo ready</Badge>
          </div>
        </CardBody>
      </Card>
    </div>
  );
}