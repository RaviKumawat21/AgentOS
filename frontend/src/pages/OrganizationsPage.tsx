import { useEffect, useState } from 'react';
import { createOrganization, listOrganizations } from '../api/organizations';
import type { Organization } from '../types/organization';
import { Badge, Button, Card, CardBody, Input, Label, SectionTitle, Spinner, Textarea } from '../components/Ui';

export function OrganizationsPage() {
  const [organizations, setOrganizations] = useState<Organization[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [form, setForm] = useState({ name: '', slug: '', description: '' });

  async function loadOrganizations() {
    setLoading(true);
    setError(null);
    try {
      setOrganizations(await listOrganizations());
    } catch (loadError) {
      setError(loadError instanceof Error ? loadError.message : 'Failed to load organizations');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    void loadOrganizations();
  }, []);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSaving(true);
    setError(null);
    try {
      await createOrganization({ ...form, description: form.description || undefined });
      setForm({ name: '', slug: '', description: '' });
      await loadOrganizations();
    } catch (submitError) {
      setError(submitError instanceof Error ? submitError.message : 'Failed to create organization');
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
      <Card>
        <CardBody>
          <div className="mb-4 flex items-center justify-between gap-3">
            <SectionTitle>Organizations</SectionTitle>
            <Badge>{organizations.length} total</Badge>
          </div>

          {loading ? (
            <div className="flex items-center gap-3 rounded-2xl border border-zinc-800 bg-zinc-950/60 px-4 py-6 text-sm text-zinc-400">
              <Spinner /> Loading organizations...
            </div>
          ) : organizations.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-zinc-800 bg-zinc-950/50 px-4 py-10 text-center text-sm text-zinc-400">
              No organizations yet. Create one on the right to start the demo.
            </div>
          ) : (
            <div className="grid gap-4 md:grid-cols-2">
              {organizations.map((organization) => (
                <div key={organization.id} className="rounded-2xl border border-zinc-800 bg-zinc-950/70 p-4">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="text-base font-medium text-white">{organization.name}</div>
                      <div className="mt-1 text-sm text-zinc-500">@{organization.slug}</div>
                    </div>
                    <Badge>{new Date(organization.created_at).toLocaleDateString()}</Badge>
                  </div>
                  {organization.description ? <p className="mt-3 text-sm leading-6 text-zinc-400">{organization.description}</p> : null}
                </div>
              ))}
            </div>
          )}
        </CardBody>
      </Card>

      <Card>
        <CardBody>
          <SectionTitle>Create Organization</SectionTitle>
          <form className="mt-5 space-y-4" onSubmit={handleSubmit}>
            <div>
              <Label>Name</Label>
              <Input value={form.name} onChange={(event) => setForm((current) => ({ ...current, name: event.target.value }))} placeholder="Acme Corp" required />
            </div>
            <div>
              <Label>Slug</Label>
              <Input value={form.slug} onChange={(event) => setForm((current) => ({ ...current, slug: event.target.value }))} placeholder="acme-corp" required />
            </div>
            <div>
              <Label>Description</Label>
              <Textarea value={form.description} onChange={(event) => setForm((current) => ({ ...current, description: event.target.value }))} placeholder="Optional context for the organization" rows={4} />
            </div>
            {error ? <p className="text-sm text-red-400">{error}</p> : null}
            <Button type="submit" className="w-full" disabled={saving}>
              {saving ? <Spinner /> : null}
              {saving ? 'Creating...' : 'Create Organization'}
            </Button>
          </form>
        </CardBody>
      </Card>
    </div>
  );
}