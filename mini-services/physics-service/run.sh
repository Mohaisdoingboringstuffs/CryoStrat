#!/usr/bin/env bash
# Start the StratoTherm physics service (Flask) on port 5001.
cd "$(dirname "$0")"
export PYTHONPATH="$(pwd)"
PY=python3
if [ -x .venv/bin/python ]; then
  PY=.venv/bin/python
fi
exec "$PY" -m flask --app app run --host 127.0.0.1 --port 5001 --with-threads
