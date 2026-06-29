# Project Setup Guide 🚀

Welcome to the **Agentic AI Hands-on Workshop** codebase! This guide is designed to help you set up and run the workshop interactive slides and the agent coding environment from scratch on either **macOS** or **Windows**.

---

## 🛠️ Step 1: Pre-requisites installation

Before you begin, you need to install **Node.js** (for running the slide deck) and **Python** (for building the AI Agent).

### 1. Install Node.js (V20+)
- **Windows:** Download and run the official installer from [nodejs.org](https://nodejs.org/). Make sure to check the box to automatically install the necessary tools.
- **macOS:** Download the installer from the website, or if you use Homebrew, run:
  ```bash
  brew install node
  ```
- **Verify installation:** Open a terminal (CMD / PowerShell on Windows, Terminal on macOS) and run:
  ```bash
  node --version
  npm --version
  ```

### 2. Install Python (3.9 to 3.11 recommended)
- **Windows:** Download the installer from [python.org](https://www.python.org/downloads/). 
  > [!IMPORTANT]
  > During the installation process, **you must check the box that says "Add python.exe to PATH"** before clicking Install.
- **macOS:** Download the installer from python.org, or install via Homebrew:
  ```bash
  brew install python
  ```
- **Verify installation:** Run:
  ```bash
  python --version   # Or python3 --version
  pip --version      # Or pip3 --version
  ```

---

## 💻 Step 2: Setup & Run the Interactive Slide Deck

The slide deck is built using Reveal.js and Vite. Follow these steps to launch it:

1. Open your terminal and navigate to the project directory:
   ```bash
   cd agentic-ai
   ```
2. Install the frontend dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```
4. **Access the slides:** Open the localhost link reported in your terminal output (usually `http://localhost:5173/` or `http://localhost:5174/`) in your web browser.
   - Use the **Right/Left arrow keys** or **Spacebar** to navigate slides.
   - Press **F** to enter full screen.
   - Press **M** to toggle the slide Table of Contents drawer.

---

## 🤖 Step 3: Setup the Python Resume Reviewer Agent

The Python coding workspace is located inside the `resume-review-agent` directory.

### 1. Navigate to the agent directory
In a new terminal window:
```bash
cd resume-review-agent
```

### 2. Create a Virtual Environment
A virtual environment keeps the package dependencies isolated from the rest of your system.

- **macOS / Linux:**
  ```bash
  python3 -m venv venv
  ```
- **Windows:**
  ```cmd
  python -m venv venv
  ```

### 3. Activate the Virtual Environment
- **macOS / Linux:**
  ```bash
  source venv/bin/activate
  ```
- **Windows (Command Prompt - CMD):**
  ```cmd
  venv\Scripts\activate.bat
  ```
- **Windows (PowerShell):**
  ```powershell
  venv\Scripts\Activate.ps1
  ```
  *(If you get a script execution policy error on PowerShell, run `Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope Process` first)*

> [!TIP]
> You will know activation was successful when you see `(venv)` prepended to your command prompt/line.

### 4. Install Dependencies
Ensure your virtual environment is active, then run:
```bash
pip install -r requirements.txt
```

This will install the core library stack:
- `langgraph` (Stateful multi-agent orchestrator)
- `langchain-openai` (OpenAI model clients)
- `streamlit` (UI builder framework)
- `pydantic` (Data schemas)
- `python-dotenv` (Environment config)

---

## 🔑 Step 4: Environment Variables & API Keys

Before building the agent, you need to configure an API key for your LLM provider.

1. Open the file `resume-review-agent/.env` in your code editor.
2. Locate the provider you want to use and replace the placeholder text with your API key:
   - **For OpenAI:** Uncomment and configure `OPENAI_API_KEY=your_real_key`
   - **For OpenRouter (free LLMs):** Configure the OpenRouter keys and base URL.
   - **For Local Ollama:** Set the Ollama URL and base configurations.

---

## 🚀 Step 5: Running your Streamlit Agent App

During the workshop, as you build your agent's Streamlit frontend (e.g., in a file named `app.py`), you can run and interact with it in real-time by running:

```bash
streamlit run app.py
```
This will automatically spin up a web server and open a local interface at `http://localhost:8501/` in your browser.
