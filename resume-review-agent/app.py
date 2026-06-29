"""Streamlit UI for the Stateless Resume Reviewer agent."""

import streamlit as st
from graph import app

# ─── Page Configuration ─────────────────────────────────────────────
st.set_page_config(
    page_title="Stateless Resume Reviewer",
    page_icon="📄",
    layout="wide",
)

# ─── Custom Styling ─────────────────────────────────────────────────
st.markdown(
    """
    <style>
    @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700;800&display=swap');

    html, body, [class*="css"] {
        font-family: 'Inter', sans-serif;
    }

    .main-title {
        text-align: center;
        background: linear-gradient(135deg, #6366f1 0%, #06b6d4 100%);
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
        font-size: 2.8rem;
        font-weight: 800;
        margin-bottom: 0;
    }

    .subtitle {
        text-align: center;
        color: #94a3b8;
        font-size: 1.1rem;
        margin-bottom: 2rem;
    }

    .score-circle {
        display: flex;
        align-items: center;
        justify-content: center;
        width: 100px;
        height: 100px;
        border-radius: 50%;
        font-size: 2.2rem;
        font-weight: 800;
        margin: 0 auto 1rem auto;
        border: 4px solid;
    }

    .score-high { border-color: #10b981; color: #10b981; }
    .score-mid  { border-color: #f59e0b; color: #f59e0b; }
    .score-low  { border-color: #ef4444; color: #ef4444; }

    .section-header {
        font-weight: 700;
        font-size: 1.15rem;
        margin-bottom: 0.5rem;
        padding-bottom: 0.3rem;
        border-bottom: 2px solid rgba(99, 102, 241, 0.3);
    }

    .strength-item  { border-left: 3px solid #10b981; padding-left: 0.75rem; margin-bottom: 0.5rem; }
    .weakness-item  { border-left: 3px solid #ef4444; padding-left: 0.75rem; margin-bottom: 0.5rem; }
    .rec-item       { border-left: 3px solid #6366f1; padding-left: 0.75rem; margin-bottom: 0.5rem; }
    </style>
    """,
    unsafe_allow_html=True,
)

# ─── Header ─────────────────────────────────────────────────────────
st.markdown('<h1 class="main-title">📄 Stateless Resume Reviewer</h1>', unsafe_allow_html=True)
st.markdown(
    '<p class="subtitle">Paste your resume text below and let our AI recruiter agent evaluate it instantly.</p>',
    unsafe_allow_html=True,
)

# ─── Input Area ─────────────────────────────────────────────────────
resume_input = st.text_area(
    "Paste your resume here",
    height=250,
    placeholder="Paste your full resume text here...",
)

col_btn, _ = st.columns([1, 4])
with col_btn:
    review_clicked = st.button("🚀 Review Resume", type="primary", use_container_width=True)

# ─── Execution & Results ────────────────────────────────────────────
if review_clicked:
    if not resume_input.strip():
        st.warning("⚠️ Please paste your resume text before clicking Review.")
    else:
        with st.spinner("🔍 Analyzing your resume with the AI recruiter agent..."):
            result = app.invoke({"resume": resume_input})

        # ── ATS Score ────────────────────────────────────────────
        st.divider()
        score = result["ats_score"]
        if score >= 75:
            score_class = "score-high"
        elif score >= 50:
            score_class = "score-mid"
        else:
            score_class = "score-low"

        st.markdown(
            f'<div class="score-circle {score_class}">{score}</div>',
            unsafe_allow_html=True,
        )
        st.markdown(
            f"<p style='text-align:center; color:#94a3b8; font-size:0.95rem;'>ATS Compatibility Score</p>",
            unsafe_allow_html=True,
        )

        # ── Strengths & Weaknesses (side-by-side) ───────────────
        col_s, col_w = st.columns(2)

        with col_s:
            st.markdown('<p class="section-header" style="color:#10b981;">✅ Strengths</p>', unsafe_allow_html=True)
            for item in result["strengths"]:
                st.markdown(f'<div class="strength-item">{item}</div>', unsafe_allow_html=True)

        with col_w:
            st.markdown('<p class="section-header" style="color:#ef4444;">❌ Weaknesses</p>', unsafe_allow_html=True)
            for item in result["weaknesses"]:
                st.markdown(f'<div class="weakness-item">{item}</div>', unsafe_allow_html=True)

        # ── Recommendations ─────────────────────────────────────
        st.markdown('<p class="section-header" style="color:#6366f1;">💡 Recommendations</p>', unsafe_allow_html=True)
        for item in result["recommendations"]:
            st.markdown(f'<div class="rec-item">{item}</div>', unsafe_allow_html=True)
