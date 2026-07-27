from fastapi import APIRouter
from pydantic import BaseModel, Field
from openai import OpenAI
from dotenv import load_dotenv
import os

load_dotenv()

router = APIRouter(prefix="/agents", tags=["Agents"])

client = OpenAI(
    api_key=os.getenv("GROQ_API_KEY"),
    base_url="https://api.groq.com/openai/v1"
)


class PlanRequest(BaseModel):
    goal: str = Field(..., min_length=5, max_length=500)


class AgentStep(BaseModel):
    agent: str
    action: str
    status: str = "planned"


class PlanResponse(BaseModel):
    goal: str
    orchestrator_plan: str
    steps: list[AgentStep]
    human_approval_required: bool
    estimated_time: str
    final_result: str | None = None


@router.post("/plan", response_model=PlanResponse)
async def create_plan(payload: PlanRequest):
    goal = payload.goal.strip()
    goal_lower = goal.lower()

    steps = [
        AgentStep(agent="Orchestrator", action="Analyze goal and break it into sub-tasks", status="completed"),
    ]

    if any(word in goal_lower for word in ["email", "follow-up", "follow up", "sales", "client", "pricing", "proposal", "lead"]):
        steps.extend([
            AgentStep(agent="Sales Agent", action="Draft a professional follow-up email"),
            AgentStep(agent="Research Agent", action="Gather relevant product and pricing context"),
        ])
        human_approval = True
        plan_text = "Sales-related goal detected. Routing to Sales + Research agents."
        
        result_prompt = f"""You are an expert Sales Agent working inside AgentOS.

Write a complete, ready-to-send professional follow-up email based on this goal:
"{goal}"

Rules:
- Do NOT use placeholders like [Name], [Company], [Product] etc.
- Invent realistic but professional details if specific information is missing.
- Keep the tone warm, confident and helpful.
- Maximum 120-140 words.
- Include a clear subject line at the top.
- End with a professional signature (use the name "Alex Rivera, Account Executive").
"""

    elif any(word in goal_lower for word in ["support", "ticket", "customer", "help", "issue", "problem"]):
        steps.append(AgentStep(agent="Support Agent", action="Analyze the issue and draft a clear response"))
        human_approval = False
        plan_text = "Support goal detected. Routing to Support Agent."
        
        result_prompt = f"""You are an expert Customer Support Agent.

Write a clear, empathetic and solution-oriented response to this issue:
"{goal}"

Rules:
- Be professional and helpful.
- Give concrete next steps.
- Do not use placeholders.
- Keep it under 130 words.
"""

    else:
        steps.append(AgentStep(agent="General Agent", action="Analyze the goal and prepare a structured plan"))
        human_approval = True
        plan_text = "General business goal detected. Using multi-agent collaboration."
        
        result_prompt = f"""You are a senior business assistant inside AgentOS.

Provide a clear and professional response or short action plan for this goal:
"{goal}"

Rules:
- Be concrete and useful.
- Do not use placeholders.
- Structure the answer cleanly.
- Keep it under 150 words.
"""

    steps.append(AgentStep(agent="Memory Agent", action="Store the final result in long-term memory", status="planned"))

    # Call Groq
    final_result = None
    try:
        response = client.chat.completions.create(
            model="llama-3.3-70b-versatile",
            messages=[
                {
                    "role": "system",
                    "content": "You are a highly capable AI agent inside AgentOS. Always produce polished, professional, and ready-to-use output. Never use square-bracket placeholders."
                },
                {"role": "user", "content": result_prompt}
            ],
            temperature=0.6,
            max_tokens=450
        )
        final_result = response.choices[0].message.content.strip()
    except Exception as e:
        final_result = f"Error generating result: {str(e)}"

    return PlanResponse(
        goal=goal,
        orchestrator_plan=plan_text,
        steps=steps,
        human_approval_required=human_approval,
        estimated_time="1-3 minutes",
        final_result=final_result
    )