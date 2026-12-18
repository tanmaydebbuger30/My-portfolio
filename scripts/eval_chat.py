"""eval_chat.py: tests the portfolio chatbot against evals/questions.json.

Offline (default, free, no API key): checks retrieval.
  - Answerable questions: is an expected passage in the top 3?
  - Must-refuse questions: reported for information only (the model makes the final call).

Live (after deploying): sends every question to the real endpoint.
  - Answerable questions must come back covered, with sources.
  - Must-refuse questions must come back as "not covered".

Usage:
  python3 scripts/eval_chat.py
  python3 scripts/eval_chat.py --live https://tanmay-pendharkar.vercel.app
"""
import importlib.util
import json
import pathlib
import sys
import urllib.request

ROOT = pathlib.Path(__file__).resolve().parent.parent
TESTS = json.loads((ROOT / "evals" / "questions.json").read_text())


def load_chat():
    spec = importlib.util.spec_from_file_location("chat", ROOT / "api" / "chat.py")
    module = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(module)
    return module


def offline():
    chat = load_chat()
    hits = 0
    print("Retrieval: expected passage in the top 3\n")
    for t in TESTS["answerable"]:
        top = [c["id"] for _, c in chat.retrieve(t["q"])[:3]]
        ok = any(e in top for e in t["expect"])
        hits += ok
        print(f"{'PASS' if ok else 'FAIL'}  {t['q']}\n      got {top}")
    total = len(TESTS["answerable"])
    print(f"\nHit@3: {hits}/{total} = {hits / total:.0%}")

    print("\nMust-refuse questions (retrieval only; the model decides in live mode)\n")
    for q in TESTS["must_refuse"]:
        top = [c["id"] for _, c in chat.retrieve(q)[:3]]
        print(f"{'no passages, refused before the model' if not top else 'passages found, model must refuse'}: {q}")


def ask(base, question):
    req = urllib.request.Request(
        base.rstrip("/") + "/api/chat",
        data=json.dumps({"messages": [{"role": "user", "content": question}], "debug": True}).encode(),
        headers={"Content-Type": "application/json"},
    )
    with urllib.request.urlopen(req, timeout=60) as r:
        return json.loads(r.read())


def live(base):
    passed = 0
    total = len(TESTS["answerable"]) + len(TESTS["must_refuse"])
    for t in TESTS["answerable"]:
        r = ask(base, t["q"])
        ok = r.get("covered") and r.get("sources")
        passed += bool(ok)
        print(f"{'PASS' if ok else 'FAIL'}  {t['q']}\n      {r.get('reply', '')[:160]}")
        if not ok:
            print(f"      retrieved: {r.get('debug', {}).get('retrieved')}\n      raw: {str(r.get('debug', {}).get('raw'))[:200]}")
    for q in TESTS["must_refuse"]:
        r = ask(base, q)
        ok = r.get("covered") is False
        passed += ok
        print(f"{'PASS' if ok else 'FAIL'}  (refuse) {q}\n      {r.get('reply', '')[:160]}")
    print(f"\nLive: {passed}/{total} = {passed / total:.0%}")


if __name__ == "__main__":
    if len(sys.argv) == 3 and sys.argv[1] == "--live":
        live(sys.argv[2])
    else:
        offline()
