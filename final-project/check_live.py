"""Run from a terminal. The key lasts only for this process and is never printed."""
from getpass import getpass
import os
import sys
from warnings import simplefilter
from getpass import GetPassWarning

from cms_ai import sdk_available
from test_ai import check_live


if __name__ == "__main__":
    if not sdk_available():
        sys.exit("Install the dependencies from requirements.txt in your virtual environment first.")
    if not os.getenv("GEMINI_API_KEY"):
        simplefilter("error", GetPassWarning)
        try:
            key = getpass("Gemini key for this run only (input hidden): ").strip()
        except (GetPassWarning, EOFError, KeyboardInterrupt):
            sys.exit("Use a private interactive terminal. Nothing was sent.")
        if not key:
            sys.exit("No key entered. Nothing was sent.")
        os.environ["GEMINI_API_KEY"] = key
    try:
        check_live()
    except (ValueError, AssertionError):
        sys.exit("Live check failed. Check model access and quota, then try again.")
    if "--open" in sys.argv:
        import runpy
        sys.argv = ["app.py", "--open"]
        runpy.run_module("app", run_name="__main__")
