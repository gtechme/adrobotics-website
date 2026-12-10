#!/usr/bin/env python3
"""
Copy all content from an old SQLite database into a freshly created one.

Why this exists: in development Payload applies schema changes to SQLite automatically, but when a change makes it
rebuild existing tables (enabling drafts, removing a field, changing "required") that step can stop half way with
"index ... already exists". The reliable way through is:

  1. stop the dev server and move adr.db aside (keep it: it is the source);
  2. let Payload create an empty database with the new structure:  pnpm payload run scripts/touch-db.ts
  3. copy the content across:                                       python3 scripts/copy-db-content.py OLD.db adr.db

Every table that exists in both is copied, using the columns they have in common. Tables or columns that only exist
in the old database are reported and left behind; new columns take their defaults, and a new required column that
has no default is filled with an empty value (and reported).
"""
import sqlite3
import sys

SKIP = {'payload_migrations', 'payload_locked_documents', 'payload_locked_documents_rels', 'payload_kv'}


def main(old_path: str, new_path: str) -> int:
    db = sqlite3.connect(new_path)
    db.execute('PRAGMA foreign_keys = OFF')
    db.execute('ATTACH DATABASE ? AS old', (old_path,))

    def tables(schema: str) -> list[str]:
        rows = db.execute(f"SELECT name FROM {schema}.sqlite_master WHERE type = 'table' AND name NOT LIKE 'sqlite_%'")
        return sorted(r[0] for r in rows)

    def columns(schema: str, table: str) -> list[str]:
        return [r[1] for r in db.execute(f'PRAGMA {schema}.table_info("{table}")')]

    new_tables, old_tables = set(tables('main')), tables('old')
    copied = 0
    for table in old_tables:
        if table in SKIP or table.startswith('__new_'):
            continue
        count = db.execute(f'SELECT count(*) FROM old."{table}"').fetchone()[0]
        if table not in new_tables:
            if count:
                print(f'  left behind: table {table} ({count} rows) no longer exists')
            continue
        old_cols, new_cols = columns('old', table), columns('main', table)
        common = [c for c in old_cols if c in new_cols]
        dropped = [c for c in old_cols if c not in new_cols]
        if dropped and count:
            print(f'  left behind: {table}.{", ".join(dropped)}')
        cols = ', '.join(f'"{c}"' for c in common)
        # a new required column with no default (a field that was added as "required"): old rows get an empty value
        blank = [r[1] for r in db.execute(f'PRAGMA main.table_info("{table}")') if r[1] not in old_cols and r[3] and r[4] is None and not r[5]]
        if blank and count:
            print(f'  filled with an empty value: {table}.{", ".join(blank)}')
        into = ', '.join([cols] + [f'"{c}"' for c in blank])
        values = ', '.join([cols] + ["''" for _ in blank])
        db.execute(f'DELETE FROM main."{table}"')
        db.execute(f'INSERT INTO main."{table}" ({into}) SELECT {values} FROM old."{table}"')
        copied += count
    db.commit()
    problems = db.execute('PRAGMA main.foreign_key_check').fetchall()
    print(f'copied {copied} rows; foreign key problems: {len(problems)}')
    return 1 if problems else 0


if __name__ == '__main__':
    if len(sys.argv) != 3:
        sys.exit('usage: copy-db-content.py OLD.db NEW.db')
    sys.exit(main(sys.argv[1], sys.argv[2]))
