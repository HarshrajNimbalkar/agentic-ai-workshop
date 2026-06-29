"""LangGraph workflow compiler — assembles nodes and edges into an executable state machine."""

from langgraph.graph import StateGraph, START, END

from nodes import review_resume
from state import ResumeState

# Build the graph
workflow = StateGraph(ResumeState)

# Add the single reviewer node
workflow.add_node("reviewer", review_resume)

# Wire the execution path: START -> reviewer -> END
workflow.add_edge(START, "reviewer")
workflow.add_edge("reviewer", END)

# Compile into a runnable application
app = workflow.compile()
