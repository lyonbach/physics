# Project structure

This project is a browser-based 2D physics sandbox. TypeScript classes model
points and spring-connected shapes, update their motion, detect collisions with
the canvas bounds, and render the result on an HTML canvas.

## Source layout

- `index.html` provides the `gameArea` canvas and loads the compiled
  `dist/main.js` module.
- `src/main.ts` is the browser entry point. It validates the canvas and its 2D
  context, creates `App`, and starts its animation loop.
- `src/app.ts` initializes and coordinates the simulation, handles browser
  input, advances physics, and requests frames.
- `src/types.ts` contains the shared `Vector2` value class and its vector
  operations.
- `src/component.ts` defines the physics primitives `Point` and `Edge`.
- `src/object.ts` composes points and edges into `PhysicsObject` instances and
  provides the `SimpleObject`, `Square`, and `Triangle` shape classes.
- `src/container.ts` holds the simulation bounds and physics objects, and
  delegates updates, forces, and drawing to those objects.
- `src/environment.ts` defines environmental forces and the `MoonEnvironment`
  and `EarthEnvironment` presets.
- `src/collision.ts` contains the collision result, bounds checker, and
  collision solver.
- `src/hud.ts` draws the selected object's center-point information.

## How the classes are connected

`main.ts` creates one `App` with the canvas context. `App` creates a `Container`
for the viewport, adds a `Triangle` and `Square` to its `objects` array, then
creates a `MoonEnvironment`, a `CollisionChecker`, a `CollisionSolver`, and a
`Hud`. The checker retains a reference to the container's live `objects` array
and receives the container when checking bounds. The solver and HUD retain the
container itself.

The object hierarchy is compositional:

```text
App
├── Container
│   └── PhysicsObject[]
│       ├── Triangle / Square
│       │   ├── Point[]
│       │   └── Edge[]
│       └── ...
├── Environment
├── CollisionChecker ── reads Container bounds and objects
├── CollisionSolver ─── uses Container bounds
└── Hud ──────────────── reads Container and draws through the canvas context
```

`Triangle` and `Square` extend `SimpleObject`, which extends `PhysicsObject`.
Each concrete shape constructs its points and edges, then passes those arrays
to the base object. An `Edge` connects two `Point` instances and registers
itself with each point; it also stores the spring and damping parameters and
its initial resting length. `PhysicsObject` owns the arrays, calculates edge
forces, updates its points, and draws the shape.

`Vector2` is the shared value type for positions, velocities, accelerations,
forces, and gravity. Points accumulate applied and environmental forces,
derive acceleration from their mass, and integrate velocity and position at
each physics step.

## Frame and physics flow

`App.run()` is scheduled with `requestAnimationFrame`. It accumulates elapsed
frame time and advances physics in fixed `1/240`-second steps. Each step:

1. `Container.update()` updates every physics object.
2. The environment applies gravity and air resistance to each object's points.
3. The collision checker finds points beyond the container's four bounds.
4. The solver clamps colliding points to the bounds and reverses/damps their
   velocity.

After the physics steps, the container draws the objects and the HUD draws the
first object's center-point readout. `App` binds its resize and input handlers
to `window` with `.bind(this)` so callbacks retain the `App` instance as `this`.
The animation loop is likewise started and rescheduled with
`requestAnimationFrame(this.run.bind(this))`.

## Build and run

The project uses TypeScript with strict checking and emits ES modules from
`src/` into `dist/`. Run `npm run build` to compile, then `npm run serve` to
serve the project locally. `npm run typecheck` checks the TypeScript without
emitting files.
