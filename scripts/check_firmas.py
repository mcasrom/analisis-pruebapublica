#!/usr/bin/env python3
"""Falla si un post nuevo publicado con `assisted` no lleva nota y @pruebapublica.

Los posts anteriores al 30-nov-2026 pueden estar en firmas_baseline.txt: se
avisa de ellos sin bloquear. Cualquier post nuevo que incumpla falla.
"""
from __future__ import annotations
import argparse
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
POSTS = ROOT / "src" / "content" / "posts"
BASELINE = Path(__file__).resolve().parent / "firmas_baseline.txt"
NOTE_MARKERS = ("Nota sobre el proceso de elaboración", "Nota de elaboración", "Nota sobre el proceso")


def violations() -> list[str]:
    errors = []
    for path in sorted(POSTS.glob("*.md")):
        text = path.read_text(encoding="utf-8", errors="replace")
        if not text.startswith("---"):
            continue
        parts = text.split("---", 2)
        if len(parts) < 3:
            continue
        front, body = parts[1], parts[2]
        assisted = re.search(r"^assisted:\s*(.+)$", front, re.M)
        if not assisted or assisted.group(1).strip().lower() in {"", '""', "''", "null", "~"}:
            continue
        if re.search(r"^draft:\s*true\s*$", front, re.M):
            continue
        missing = []
        if not any(marker in body for marker in NOTE_MARKERS):
            missing.append("nota")
        if "@pruebapublica" not in body:
            missing.append("firma @pruebapublica")
        if missing:
            errors.append(f"{path.relative_to(ROOT)}: falta {' y '.join(missing)}")
    return errors


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("--write-baseline", action="store_true")
    ap.add_argument("--strict", action="store_true")
    args = ap.parse_args()
    errors = violations()
    if args.write_baseline:
        BASELINE.write_text("\n".join(errors) + "\n", encoding="utf-8")
        print(f"baseline escrito: {len(errors)} entradas")
        return 0
    baseline = set()
    if BASELINE.exists():
        baseline = {line.strip() for line in BASELINE.read_text(encoding="utf-8").splitlines() if line.strip()}
    new_errors = [error for error in errors if error not in baseline]
    legacy = [error for error in errors if error in baseline]
    if legacy:
        print(f"aviso: {len(legacy)} posts legacy sin firma (baseline)", file=sys.stderr)
    if new_errors or args.strict and errors:
        print("Firma editorial incompleta en posts nuevos con `assisted`:", file=sys.stderr)
        for error in (errors if args.strict else new_errors):
            print(" -", error, file=sys.stderr)
        return 1
    print("firmas editoriales OK")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
