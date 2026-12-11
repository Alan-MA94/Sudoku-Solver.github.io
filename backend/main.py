from fastapi import FastAPI

app = FastAPI(title="Sudoku Solver API")


@app.get("/")
def home():
    return {"message": "Sudoku Solver API is running!"}


@app.get("/health")
def health():
    return {"status": "ok"}