from contextlib import asynccontextmanager


@asynccontextmanager
async def lifespan(app):
    print("🚀 AgentOS API Starting...")

    yield

    print("🛑 AgentOS API Stopping...")