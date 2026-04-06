#!/bin/bash
# Run all 13 extraction sessions in parallel.
# Execute from component-library/ directory.
# Sessions 14 and 15 must be run AFTER these complete.

echo "Launching 13 extraction sessions..."
echo "Sessions will write output to output/"
echo ""

for i in $(seq -w 1 13); do
  echo "Starting session $i..."
  claude --dangerously-skip-permissions -p "$(cat prompts/session-${i}-prompt.txt)" &
  sleep 2  # small delay so they don't all hit the API at the exact same instant
done

echo ""
echo "All 13 sessions launched. Wait for all to complete, then run:"
echo "  claude --dangerously-skip-permissions -p \"\$(cat prompts/session-14-prompt.txt)\""
echo "  claude --dangerously-skip-permissions -p \"\$(cat prompts/session-15-prompt.txt)\""
