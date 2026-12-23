"""Legacy wrapper kept for compatibility; delegates to generate_profile_evolution.py."""

from pathlib import Path
import subprocess
import sys


if __name__ == "__main__":
    script = Path(__file__).resolve().parent / "generate_profile_evolution.py"
    result = subprocess.run([sys.executable, str(script)], check=False)
    sys.exit(result.returncode)
