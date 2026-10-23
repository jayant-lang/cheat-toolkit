# Python Reference

## Problem Solving
- Use list comprehensions for concise loops
- Built-in functions: `map`, `filter`, `zip`, `enumerate`
- Libraries: `math`, `collections`, `itertools`, `functools`

## Debugging
- Use `print()` for quick inspection
- Use `pdb` for interactive debugging: `import pdb; pdb.set_trace()`
- Exception handling: `try/except`

## Common Patterns
- Dictionary manipulation
- File I/O: `with open('file.txt') as f:`
- Lambda functions

## Example
```python
def factorial(n):
    return 1 if n == 0 else n * factorial(n-1)
```
