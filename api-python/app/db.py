import sqlite3
from contextlib import closing
from functools import lru_cache
from pathlib import Path
from typing import Generator

from app.core.config import get_settings


SQL_DIR = Path(__file__).resolve().parents[2] / "database"


@lru_cache
def load_query(name: str) -> str:
    return (SQL_DIR / "queries" / name).read_text(encoding="utf-8")


def connect(database_path: Path | None = None) -> sqlite3.Connection:
    path = database_path or get_settings().resolved_database_path
    path.parent.mkdir(parents=True, exist_ok=True)
    connection = sqlite3.connect(path, timeout=10)
    connection.row_factory = sqlite3.Row
    connection.execute(load_query("pragma_foreign_keys.sql"))
    connection.execute(load_query("pragma_busy_timeout.sql"))
    return connection


def get_db() -> Generator[sqlite3.Connection, None, None]:
    connection = connect()
    try:
        yield connection
        connection.commit()
    except Exception:
        connection.rollback()
        raise
    finally:
        connection.close()


def initialize_database() -> None:
    with closing(connect()) as connection:
        connection.executescript((SQL_DIR / "schema.sql").read_text(encoding="utf-8"))
        article_columns = {
            row["name"]
            for row in connection.execute(
                load_query("pragma_articles_table_info.sql")
            )
        }
        if "owner_id" not in article_columns:
            connection.executescript(
                (SQL_DIR / "migrations" / "add_articles_owner_id.sql").read_text(
                    encoding="utf-8"
                )
            )
        if "category" in article_columns and "category_id" not in article_columns:
            connection.executescript(
                (
                    SQL_DIR
                    / "migrations"
                    / "migrate_category_to_category_id.sql"
                ).read_text(encoding="utf-8")
            )
        connection.commit()
