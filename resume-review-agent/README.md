# 📄 Stateless Resume Reviewer

An AI-powered resume evaluation agent built with **LangGraph**, **LangChain**, and **Streamlit**. Paste any resume text and get an instant structured review including ATS score, strengths, weaknesses, and actionable recommendations.

![Python](https://img.shields.io/badge/Python-3.9+-3776AB?logo=python&logoColor=white)
![Streamlit](https://img.shields.io/badge/Streamlit-1.x-FF4B4B?logo=streamlit&logoColor=white)
![LangGraph](https://img.shields.io/badge/LangGraph-Agent_Framework-06B6D4)

## ✨ Features

- **AI Recruiter Agent** — Evaluates resumes using a Senior Technical Recruiter persona
- **Structured Output** — Returns validated JSON with ATS score, strengths, weaknesses & recommendations
- **LangGraph Pipeline** — Stateless graph workflow: `START → reviewer → END`
- **Multi-Provider Support** — Works with NVIDIA NIM, OpenAI, OpenRouter, or local Ollama
- **Beautiful UI** — Polished Streamlit dashboard with color-coded score rings

## 🏗️ Architecture

```
state.py    →  ResumeState TypedDict (graph memory)
prompts.py  →  RECRUITER_PROMPT template
models.py   →  ResumeReview Pydantic schema
nodes.py    →  review_resume() node function
graph.py    →  StateGraph compiler (START → reviewer → END)
app.py      →  Streamlit frontend dashboard
```

## 🚀 Quick Start

### 1. Clone & Install

```bash
git clone https://github.com/YOUR_USERNAME/resume-review-agent.git
cd resume-review-agent
pip install -r requirements.txt
```

### 2. Configure API Key

```bash
cp .env.example .env
# Edit .env and add your API key
```

Get a free NVIDIA NIM key at [build.nvidia.com](https://build.nvidia.com).

### 3. Run

```bash
streamlit run app.py
```

Open [http://localhost:8501](http://localhost:8501) in your browser.

## 🔑 Supported LLM Providers

| Provider | Base URL | Model Example |
|----------|----------|---------------|
| **NVIDIA NIM** | `https://integrate.api.nvidia.com/v1` | `meta/llama-3.1-70b-instruct` |
| **OpenAI** | *(default)* | `gpt-4o-mini` |
| **OpenRouter** | `https://openrouter.ai/api/v1` | `meta-llama/llama-3-8b-instruct:free` |
| **Ollama** | `http://localhost:11434/v1` | `llama3` |

## 📁 Project Structure

```
resume-review-agent/
├── app.py              # Streamlit UI
├── graph.py            # LangGraph workflow compiler
├── nodes.py            # LLM execution node
├── models.py           # Pydantic output schema
├── prompts.py          # Recruiter prompt template
├── state.py            # Graph state definition
├── requirements.txt    # Python dependencies
├── .env.example        # Environment template
└── .gitignore
```

## 📜 License

MIT
