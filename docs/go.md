# Go Reference

## Problem Solving
- Slices and maps
- Goroutines and channels for concurrency
- Error handling: `if err != nil {}`

## Debugging
- Use `fmt.Println()`
- Use Delve debugger

## Common Patterns
- Structs and interfaces
- Defer statements
- Go modules

## Example
```go
func factorial(n int) int {
    if n == 0 {
        return 1
    }
    return n * factorial(n-1)
}
```
