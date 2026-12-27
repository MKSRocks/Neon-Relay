# Neon Relay

A browser puzzle by MKS Entertainment. Restore power to a 5 × 5 grid in eight stages.

**Play** — Download index.html and open it in any modern desktop or mobile browser. No build, dependencies or network connection required. Use touch, mouse or Tab and Space.

Each press flips the selected relay and its orthogonal neighbours. Power every relay to advance. Undo reverses one move. Reset restores the current stage.

## Engineering notes

Two 25-bit integers represent the visible board and the remaining moves. Each stage starts solved and applies a known scramble. XOR is commutative and self-inverse, so tracking odd presses against the scramble yields a valid solution even after arbitrary player input. Hints follow this solution without searching the game tree. They do not guarantee the shortest path.

## Tests

Run `node test.cjs` in this directory. The test runs the actual game script against a small DOM substitute, checking edge masks, undo, reset, hints, progression and replay. Browser rendering is outside its scope.
