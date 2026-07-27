import { useState } from 'react';
import { CheckCircle2, Clock3, Sparkles, UserRound } from 'lucide-react';
import { generatePlan } from '../api/agents';
import type { PlanResponse } from '../types/planner';
import { Badge, Button, Card, CardBody, SecondaryButton, Spinner, Textarea } from '../components/Ui';

const sampleGoals = [
  'Prepare a personalized follow-up email for a qualified sales lead asking about pricing',
  'Investigate a customer support issue and draft a fast resolution plan',
  'Research market intelligence for a new product launch and summarize next steps',
];

export function PlannerPage() {
  const [goal, setGoal] = useState(sampleGoals[0]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [plan, setPlan] = useState<PlanResponse | null>(null);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setError(null);
    try {
      setPlan(await generatePlan({ goal }));
    } catch (submitError) {
      setError(submitError instanceof Error ? submitError.message : 'Failed to generate plan');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="grid gap-6 xl:grid-cols-[0.95fr_1.05fr]">
      <Card className="overflow-hidden">
        <div className="border-b border-zinc-800 bg-gradient-to-br from-indigo-500/15 via-zinc-950 to-zinc-950 px-6 py-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-indigo-500/30 bg-indigo-500/10 px-3 py-1 text-xs font-medium text-indigo-200">
            <Sparkles className="h-3.5 w-3.5" /> Agent Planner
          </div>
          <h1 className="mt-4 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            Turn a business goal into a multi-agent plan.
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-zinc-400">
            This is the most important demo surface: type a goal, let the orchestrator split the work, and show the approval path.
          </p>
        </div>

        <CardBody>
          <form className="space-y-4" onSubmit={handleSubmit}>
            <div>
              <Textarea
                value={goal}
                onChange={(event) => setGoal(event.target.value)}
                rows={8}
                placeholder="Describe the business goal you want AgentOS to execute..."
              />
            </div>

            <div className="flex flex-wrap gap-2">
              {sampleGoals.map((example) => (
                <SecondaryButton key={example} type="button" onClick={() => setGoal(example)} className="text-xs">
                  {example}
                </SecondaryButton>
              ))}
            </div>

            {error ? <p className="text-sm text-red-400">{error}</p> : null}

            <Button type="submit" className="w-full sm:w-auto" disabled={loading || goal.trim().length < 5}>
              {loading ? <Spinner /> : null}
              {loading ? 'Generating plan...' : 'Generate Plan'}
            </Button>
          </form>
        </CardBody>
      </Card>

      <div className="space-y-6">
        <Card>
          <CardBody>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <div className="text-sm text-zinc-400">Generated response</div>
                <div className="mt-1 text-xl font-semibold text-white">Orchestrator output</div>
              </div>
              {plan ? <Badge>{plan.estimated_time}</Badge> : <Badge>Ready to generate</Badge>}
            </div>

            {plan ? (
              <div className="mt-4 space-y-4">
                <div className="rounded-2xl border border-indigo-500/20 bg-indigo-500/10 p-4">
                  <div className="text-xs uppercase tracking-[0.2em] text-indigo-300">Orchestrator plan</div>
                  <p className="mt-2 text-sm leading-6 text-zinc-100">{plan.orchestrator_plan}</p>
                </div>

                <div className="grid gap-3 sm:grid-cols-3">
                  <div className="rounded-2xl border border-zinc-800 bg-zinc-950/60 p-4">
                    <div className="flex items-center gap-2 text-sm text-zinc-400">
                      <CheckCircle2 className="h-4 w-4 text-emerald-400" /> Approval
                    </div>
                    <div className="mt-2 text-lg font-semibold text-white">
                      {plan.human_approval_required ? 'Required' : 'Not required'}
                    </div>
                  </div>
                  <div className="rounded-2xl border border-zinc-800 bg-zinc-950/60 p-4">
                    <div className="flex items-center gap-2 text-sm text-zinc-400">
                      <Clock3 className="h-4 w-4 text-indigo-400" /> ETA
                    </div>
                    <div className="mt-2 text-lg font-semibold text-white">{plan.estimated_time}</div>
                  </div>
                  <div className="rounded-2xl border border-zinc-800 bg-zinc-950/60 p-4">
                    <div className="flex items-center gap-2 text-sm text-zinc-400">
                      <UserRound className="h-4 w-4 text-violet-400" /> Goal
                    </div>
                    <div className="mt-2 line-clamp-2 text-sm font-medium text-white">{plan.goal}</div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="mt-4 rounded-2xl border border-dashed border-zinc-800 bg-zinc-950/50 px-4 py-10 text-sm text-zinc-400">
                Generated output will appear here with orchestrator summary, approval state, and agent steps.
              </div>
            )}
          </CardBody>
        </Card>

        <Card>
          <CardBody>
            <div className="flex items-center justify-between gap-3">
              <div>
                <div className="text-sm text-zinc-400">Agent steps</div>
                <div className="mt-1 text-lg font-semibold text-white">Collaborative execution trace</div>
              </div>
              <Badge>{plan?.steps.length ?? 0} steps</Badge>
            </div>

            {plan ? (
              <div className="mt-5 space-y-3">
                {plan.steps.map((step, index) => (
                  <div key={`${step.agent}-${index}`} className="flex gap-4 rounded-2xl border border-zinc-800 bg-zinc-950/60 p-4">
                    <div className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-indigo-500/15 text-xs font-semibold text-indigo-200 ring-1 ring-indigo-500/25">
                      {index + 1}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <div className="font-medium text-white">{step.agent}</div>
                        <Badge>{step.status}</Badge>
                      </div>
                      <p className="mt-1 text-sm leading-6 text-zinc-400">{step.action}</p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="mt-4 rounded-2xl border border-dashed border-zinc-800 bg-zinc-950/50 px-4 py-10 text-sm text-zinc-400">
                Plan steps are rendered here after generation.
              </div>
            )}
          </CardBody>
        </Card>

        <Card className="border-zinc-800/90 bg-zinc-900/80 shadow-glow">
          <CardBody className="space-y-4">
            <div className="flex items-center justify-between gap-3">
              <div>
                <div className="text-xs font-medium uppercase tracking-[0.2em] text-zinc-500">Agent Output</div>
                <div className="mt-1 text-lg font-semibold text-white">Final Output from Agents</div>
              </div>
              <Badge>{plan?.final_result ? 'Ready' : 'Waiting'}</Badge>
            </div>

            {plan?.final_result ? (
              <div className="rounded-2xl border border-zinc-800 bg-zinc-950/85 p-5">
                <div className="mb-3 text-xs uppercase tracking-[0.18em] text-zinc-500">Document Preview</div>
                <pre className="whitespace-pre-wrap break-words text-sm leading-7 text-zinc-100">
                  {plan.final_result}
                </pre>
              </div>
            ) : (
              <div className="rounded-2xl border border-dashed border-zinc-800 bg-zinc-950/55 px-4 py-10 text-sm text-zinc-400">
                The agents&apos; final output will appear here after the plan is generated.
              </div>
            )}
          </CardBody>
        </Card>
      </div>
    </div>
  );
}