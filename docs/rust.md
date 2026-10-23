# Rust Reference

## Problem Solving
- Ownership and borrowing
- Pattern matching: `match`
- Iterators and closures

## Debugging
- Use `println!()`
- Use `dbg!()` macro
- Error handling: `Result`, `Option`

## Common Patterns
- Traits and generics
- Enums
- Lifetimes

## Example
```rust
fn factorial(n: u32) -> u32 {
    if n == 0 { 1 } else { n * factorial(n - 1) }
}
```
