"""State schema for the Resume Reviewer LangGraph agent."""

from typing import TypedDict


class ResumeState(TypedDict):
    """Shared state dictionary passed between graph nodes.

    Created on invocation, mutated by node functions,
    and discarded once the final return completes (stateless).
    """

    resume: str
    ats_score: int
    strengths: list[str]
    weaknesses: list[str]
    recommendations: list[str]
