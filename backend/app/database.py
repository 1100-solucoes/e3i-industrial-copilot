import sqlite3
from pathlib import Path

DATABASE_PATH = Path(__file__).resolve().parent.parent / "e3i_industrial_copilot.sqlite3"


def get_connection() -> sqlite3.Connection:
    connection = sqlite3.connect(DATABASE_PATH)
    connection.row_factory = sqlite3.Row
    return connection


def initialize_database() -> None:
    with get_connection() as connection:
        connection.execute(
            """
            CREATE TABLE IF NOT EXISTS incidents (
                id INTEGER PRIMARY KEY,
                machine TEXT NOT NULL,
                sector TEXT NOT NULL,
                severity TEXT NOT NULL,
                status TEXT NOT NULL,
                symptom TEXT NOT NULL,
                created_at TEXT NOT NULL
            )
            """
        )
        connection.commit()
