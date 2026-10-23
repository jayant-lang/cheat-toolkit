# C++ Reference

## Problem Solving
- STL containers: `vector`, `map`, `set`
- Algorithms: `sort`, `find`, `accumulate`
- Smart pointers: `unique_ptr`, `shared_ptr`

## Debugging
- Use `std::cout` for inspection
- Use gdb/lldb for step debugging
- Error handling: exceptions

## Common Patterns
- RAII (Resource Acquisition Is Initialization)
- Templates
- Lambda expressions

## Example
```cpp
int factorial(int n) {
    return n == 0 ? 1 : n * factorial(n - 1);
}
```
