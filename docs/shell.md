# Shell/Bash Reference

## Problem Solving
- Pipes and redirection
- Loops: for, while
- Command substitution: `$(...)`

## Debugging
- Use `set -x` for tracing
- Use `echo` for inspection

## Common Patterns
- Functions
- Environment variables
- Script arguments

## Example
```bash
factorial() {
  if [ "$1" -eq 0 ]; then
    echo 1
  else
    echo $(( $1 * $(factorial $(( $1 - 1 )) ) ))
  fi
}
```
