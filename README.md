# AI-First CRM – HCP Interaction Module

## 📌 Overview

This project implements an **AI-first Customer Relationship Management (CRM)** module focused on **Healthcare Professional (HCP)** interactions for **Life Sciences field representatives**.

The core feature is the **Log Interaction Screen**, which enables users to:

* Log HCP interactions using **free-text or conversational input**
* Allow an **AI Agent** to extract **structured CRM fields** automatically
* **Review, edit, confirm, and save** interactions (human-in-the-loop)

The solution follows modern **AI-agent orchestration principles** using **LangGraph** and **LLMs**, emphasizing real-world usability over form-heavy workflows.

---

## 🧠 AI-First Design Philosophy

Traditional CRMs are **form-first**, requiring manual data entry after meetings. This system reverses that flow:

> **Conversation → AI Understanding → Human Validation → CRM Record**

### Why this matters

* Field reps can log interactions immediately after meetings
* AI reduces manual effort by extracting structure automatically
* Human validation ensures accuracy and compliance
* CRM adoption improves due to lower friction

---

## 🏗️ Tech Stack

### Frontend

* **React (Vite)** – fast, modern UI framework
* **React Router** – routing and navigation
* **Context API** – state management
* **Framer Motion** – smooth UI transitions
* **Tailwind CSS** – utility-first styling
* **Google Inter Font** – clean, professional typography

### Backend

* **Python**
* **FastAPI** – high-performance API framework
* **LangGraph** – AI agent orchestration
* **Groq LLM API** – large language model inference
* **SQL (Postgres / MySQL)** – interaction persistence

---

## 🤖 AI Agent Architecture (LangGraph)

The AI system is implemented as a **LangGraph state machine**, where each node represents a business-specific AI tool. This approach enables controlled, explainable, and extensible AI workflows.

### Agent State Includes

* Raw interaction text
* Detected intent (log / edit)
* Extracted structured data
* Sentiment
* Professional summary
* Final CRM-ready output

LangGraph ensures that each step is executed in a predictable order while allowing conditional branching based on user intent.

---

## 🧰 LangGraph Tools (5 Tools – Mandatory Requirement)

The HCP AI Agent uses **five clearly defined tools**:

### 1️⃣ Intent Detection Tool

Determines whether the user wants to:

* Log a new HCP interaction
* Edit an existing interaction

This allows the agent to dynamically choose the correct workflow.

---

### 2️⃣ Interaction Extraction Tool

Uses an LLM to extract structured CRM fields from raw text, including:

* Doctor name
* Specialization
* Medicines discussed
* Discussion points
* Follow-up date

This converts unstructured notes into CRM-ready data.

---

### 3️⃣ Sentiment Analysis Tool

Analyzes the HCP’s sentiment from the interaction text:

* Positive
* Neutral
* Negative

This insight helps sales teams understand doctor receptiveness and engagement.

---

### 4️⃣ Interaction Summarization Tool

Generates a **professional, concise CRM summary** (2–3 lines) suitable for sales records and reporting.

---

### 5️⃣ Log Interaction Tool

Combines all processed information into a **final CRM-ready payload**, including timestamps and metadata, ready for database persistence.

---

## 🔄 End-to-End Flow

1. User enters meeting notes in natural language
2. Frontend sends text to FastAPI backend
3. LangGraph agent orchestrates tool execution
4. Groq LLM performs extraction, sentiment analysis, and summarization
5. Structured data is returned to the frontend
6. User edits and confirms extracted fields
7. Final interaction is saved to the CRM database

---

## 🧪 Model Selection Justification (IMPORTANT)

### Required Model

* `gemma2-9b-it` (Groq)

### Actual Model Used

* `llama-3.3-70b-versatile`

### Reason

At the time of development, **`gemma2-9b-it` was unavailable or removed from the Groq console**. To ensure uninterrupted AI functionality and full LangGraph integration, `llama-3.3-70b-versatile` was used as a **compatible alternative**.

> The system is **model-agnostic** and can switch back to `gemma2-9b-it` without architectural changes once available.

This reflects real-world engineering decision-making.

---

## 🗄️ Database Note

* SQL database integration uses **Postgres / MySQL** via SQLAlchemy
* Interactions are persisted **after user confirmation**
* This aligns with real-world MVP practices while maintaining data integrity

---

## ▶️ How to Run the Project

### Backend

```bash
cd backend
pip install -r requirements.txt
uvicorn app.main:app --reload
```

### Frontend

```bash
cd frontend
npm install
npm run dev
```

---

## ✅ Summary

This implementation demonstrates:

* A true **AI-first CRM design**
* Proper use of **LangGraph for agent orchestration**
* Practical application of **Groq LLMs**
* Human-in-the-loop validation
* SQL-based interaction persistence

The focus is on **clarity, correctness, and real-world applicability**, not over-engineering.
