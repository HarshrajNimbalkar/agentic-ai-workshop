"""Pydantic output schemas for structured LLM responses."""

from pydantic import BaseModel, Field


class ResumeReview(BaseModel):
    """Structured output schema that guarantees the LLM returns
    clean, typed JSON instead of unstructured text."""

    ats_score: int = Field(
        description="ATS compatibility score from 0 to 100 based on keyword optimization, formatting, and relevance."
    )
    strengths: list[str] = Field(
        description="List of the candidate's strongest selling points including technical skills and achievements."
    )
    weaknesses: list[str] = Field(
        description="List of resume gaps, missing information, or areas that need improvement."
    )
    recommendations: list[str] = Field(
        description="Actionable suggestions for improving the resume to increase interview chances."
    )
