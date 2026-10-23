# TypeScript Reference

## Problem Solving
- Type safety: interfaces, types, generics
- Array and object manipulation
- Utility types: `Partial`, `Pick`, `Record`, `Omit`

## Debugging
- Use `console.log()`
- Type errors: check type annotations
- VS Code Intellisense

## Common Patterns
- Discriminated unions
- Type guards
- Async/await

## Example
```typescript
function factorial(n: number): number {
  return n === 0 ? 1 : n * factorial(n - 1);
}
```
