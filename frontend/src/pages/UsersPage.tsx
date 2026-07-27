import { useEffect, useState } from 'react';
import { createUser, listUsers } from '../api/users';
import { listOrganizations } from '../api/organizations';
import type { Organization } from '../types/organization';
import type { User } from '../types/user';
import { Badge, Button, Card, CardBody, Input, Label, Select, SectionTitle, Spinner } from '../components/Ui';

export function UsersPage() {
  const [users, setUsers] = useState<User[]>([]);
  const [organizations, setOrganizations] = useState<Organization[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [form, setForm] = useState({ organization_id: '', name: '', email: '' });

  async function loadData() {
    setLoading(true);
    setError(null);
    try {
      const [usersData, orgsData] = await Promise.all([listUsers(), listOrganizations()]);
      setUsers(usersData);
      setOrganizations(orgsData);
      setForm((current) => ({
        ...current,
        organization_id: current.organization_id || orgsData[0]?.id || '',
      }));
    } catch (loadError) {
      setError(loadError instanceof Error ? loadError.message : 'Failed to load users');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    void loadData();
  }, []);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSaving(true);
    setError(null);
    try {
      await createUser(form);
      setForm({ organization_id: organizations[0]?.id ?? '', name: '', email: '' });
      await loadData();
    } catch (submitError) {
      setError(submitError instanceof Error ? submitError.message : 'Failed to create user');
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="grid gap-6 xl:grid-cols-[1.15fr_0.85fr]">
      <Card>
        <CardBody>
          <div className="mb-4 flex items-center justify-between gap-3">
            <SectionTitle>Users</SectionTitle>
            <Badge>{users.length} total</Badge>
          </div>

          {loading ? (
            <div className="flex items-center gap-3 rounded-2xl border border-zinc-800 bg-zinc-950/60 px-4 py-6 text-sm text-zinc-400">
              <Spinner /> Loading users...
            </div>
          ) : users.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-zinc-800 bg-zinc-950/50 px-4 py-10 text-center text-sm text-zinc-400">
              No users yet. Add one from the form to connect people to organizations.
            </div>
          ) : (
            <div className="space-y-3">
              {users.map((user) => {
                const organization = organizations.find((item) => item.id === user.organization_id);

                return (
                  <div key={user.id} className="flex flex-col gap-3 rounded-2xl border border-zinc-800 bg-zinc-950/70 p-4 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <div className="text-base font-medium text-white">{user.name}</div>
                      <div className="mt-1 text-sm text-zinc-500">{user.email}</div>
                    </div>
                    <Badge>{organization ? organization.name : 'Organization missing'}</Badge>
                  </div>
                );
              })}
            </div>
          )}
        </CardBody>
      </Card>

      <Card>
        <CardBody>
          <SectionTitle>Create User</SectionTitle>
          <form className="mt-5 space-y-4" onSubmit={handleSubmit}>
            <div>
              <Label>Organization</Label>
              <Select value={form.organization_id} onChange={(event) => setForm((current) => ({ ...current, organization_id: event.target.value }))} required>
                {organizations.length === 0 ? <option value="">No organizations available</option> : null}
                {organizations.map((organization) => (
                  <option key={organization.id} value={organization.id}>
                    {organization.name}
                  </option>
                ))}
              </Select>
            </div>
            <div>
              <Label>Name</Label>
              <Input value={form.name} onChange={(event) => setForm((current) => ({ ...current, name: event.target.value }))} placeholder="Jordan Lee" required />
            </div>
            <div>
              <Label>Email</Label>
              <Input value={form.email} onChange={(event) => setForm((current) => ({ ...current, email: event.target.value }))} placeholder="jordan@acme.com" type="email" required />
            </div>
            {error ? <p className="text-sm text-red-400">{error}</p> : null}
            <Button type="submit" className="w-full" disabled={saving || organizations.length === 0}>
              {saving ? <Spinner /> : null}
              {saving ? 'Creating...' : 'Create User'}
            </Button>
          </form>
        </CardBody>
      </Card>
    </div>
  );
}