from fastapi import FastAPI

app = FastAPI(title="AI-First CRM - HCP Module")

@app.get("/health")
def health_check():
    return {"status": "ok"}
