"""Node functions that execute LLM calls within the LangGraph workflow."""

import json
import os
import re

from dotenv import load_dotenv
from langchain_openai import ChatOpenAI

from models import ResumeReview
from prompts import RECRUITER_PROMPT
from state import ResumeState


def review_resume(state: ResumeState) -> dict:
    """Node function: formats the recruiter prompt with the user's resume,
    invokes the LLM, parses structured JSON output, and returns state updates.

    Uses explicit JSON instruction + manual parsing for broad provider
    compatibility (works with NVIDIA NIM, OpenAI, OpenRouter, Ollama).

    Args:
        state: Current graph state containing the resume text.

    Returns:
        Dictionary of state key updates (ats_score, strengths, etc.).
    """
    load_dotenv(override=True)

    llm = ChatOpenAI(
        model=os.getenv("OPENAI_MODEL_NAME", "gpt-4o-mini"),
        openai_api_base=os.getenv("OPENAI_API_BASE"),
        openai_api_key=os.getenv("OPENAI_API_KEY"),
        temperature=0.3,
    )

    # Build the prompt with an explicit JSON output instruction
    formatted_prompt = RECRUITER_PROMPT.format(resume=state["resume"])
    json_instruction = (
        "\n\nYou MUST respond with ONLY a valid JSON object (no markdown, no explanation) "
        "matching this exact schema:\n"
        "{\n"
        '  "ats_score": <integer 0-100>,\n'
        '  "strengths": ["<string>", ...],\n'
        '  "weaknesses": ["<string>", ...],\n'
        '  "recommendations": ["<string>", ...]\n'
        "}"
    )
    full_prompt = formatted_prompt + json_instruction

    response = llm.invoke(full_prompt)
    raw_text = response.content.strip()

    # Extract JSON from the response (handles markdown code fences if present)
    json_match = re.search(r"\{[\s\S]*\}", raw_text)
    if json_match:
        json_str = json_match.group(0)
    else:
        json_str = raw_text

    result = ResumeReview.model_validate_json(json_str)

    return {
        "ats_score": result.ats_score,
        "strengths": result.strengths,
        "weaknesses": result.weaknesses,
        "recommendations": result.recommendations,
    }
