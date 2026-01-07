# PROJECT FEATURES
1. Middlewares
2. Controllers
3. Services
4. Repository
5. Mongoose - for handling queries
6. Custom Error Handling
7. Database - MongoDB, but can use any.
8. Validation - ZOD
9. DTOs - Data Transfer Object (ZOD)
10. Docker Setup

*Concept*     - *Purpose*         - *Layer*
Entity        - Database Schema   - Data Layer
DTO           - API Contract      - Transport Layer
Validation    - Runtime Safety    - Middleware
Service Types - Business Logic  - Domain Layer

# ZOD 
1. Zod is special because it:
    -Defines a data shape → DTO role
    -Validates data at runtime → validation role
    -Generates TypeScript types → compile-time safety

2. Zod is acting as: Schema + Validator + Type generator.


# DTOs - Data Transfer Object 
1. DTO = Data Transfer Object
- A DTO is a shape of data used to move data between layers: (client ↔ server, controller ↔ service)

- It is simply: “This is exactly the data I expect / allow here.”

2. DTOs solve
    - Explicitly defining allowed fields
    - Acting as a contract between frontend & backend
    - Decoupling API from database structure
    - Making refactors safe

3. Given your stack:
    -Express
    -TypeScript
    -Zod
    -Typed responses
    -Function-based services

    ✅ BEST approach:
    Zod schemas = DTOs
    Why?
    -One source of truth
    -Runtime validation + compile-time typing
    -Zero duplication
    -Easy to maintain
    This is the modern best practice.

4. Flow:
    - Zod DTO (CreateUserDTO) → validation middleware
    - DTOType (CreateUserDTOType) → controller
    - DTOType → service

5. Input DTO vs Output DTO


# Packages:
1. Logging and debugging

    ✅ morgan
    - HTTP request logging
    - See frontend calls instantly

    ✅ (Optional but good) debug
    - Namespaced logging
    - Can be enabled/disabled per module

2. Security baseline (HIGHLY RECOMMENDED)

    ✅ helmet
    - Sets secure HTTP headers
    - Prevents common attacks
    - Zero effort, high value

    ✅ (Optional) express-rat
    - Protects against brute force
    - Protects public APIs

# How interfaces + validation work together (important)
1. Validation guarantees:
    -Request shape is correct
    -Types are safe at runtime
    -Interfaces guarantee:
    -Service behavior is correct at compile time

2. ➡️ Validation = runtime safety
3. ➡️ Interfaces = compile-time safety

# Final request lifecycle (important)
Request
  ↓
Validation middleware (Zod)
  ↓
Controller (no try/catch)
  ↓
Service (throws errors)
  ↓
asyncHandler
  ↓
Global error handler
  ↓
Consistent JSON response


# Error Handling Lifecycle
Request
  ↓
asyncHandler
  ↓
Controller (async)
  ↓
Error thrown / Promise rejected
  ↓
next(error)
  ↓
Global error middleware

# Correct Mental Model
MongoDB → Repository → Domain Type
                         ↓
                    Service
                         ↓
                    Controller
                         ↓
                     Output DTO


# Production Dockerfile Setup:
1. Why this fits your setup
    - Uses npm run build → tsc
    - Uses npm run start → node dist/server.js
    - No assumptions
    - Works in CI & production

# Development Dockerfile.dev (HOT RELOAD):
1. This is critical for frontend collaboration.
2. Why this exists
    - Uses ts-node-dev
    - No TypeScript build
    - Fast feedback loop
    - Matches your dev script exactly
   
# Docker Compose (DEV-FIRST, FRONTEND-FRIENDLY)
1. Why this is perfect for a template
    -Hot reload works
    -No local Postgres needed
    -Frontend can start immediately
    -Same command every time

# *.env.example* (ENV CONTRACT)
Rules
    - .env → gitignored
    - .env.example → committed
    - CI / Prod supply real values

# *.dockerignore* (VERY IMPORTANT)
This keeps:
    - Images small
    - Secrets out
    - Builds fast

# How to use this template (REAL workflow)
1. Local development (backend + DB)
    ```
        cp .env.example .env
        docker compose up --build
    ```
2. Production build (CI / server)
    ```
        docker build -t my-api .
        docker run -p 3000:3000 --env-file .env my-api
    ```

# Why this is a GOOD TEMPLATE (important)
✔ Matches your scripts exactly
✔ Works with Express v5
✔ No assumptions hidden
✔ Dev & prod separation
✔ Frontend-ready
✔ CI-ready
✔ Reusable without changes

This avoids the #1 mistake people make with templates:
```
    “Dockerfile that doesn’t match package.json”
```

# You now have a template that’s:
✅ Cleanly structured
✅ DTO + validation–driven (single source of truth)
✅ Safe for frontend consumption
✅ Production-ready (errors, middleware, Docker, envs)
✅ Reusable without refactoring each time
That’s not beginner-level work at all 👏

<!-- {
// Early tsconfig.json contents:

  // Visit https://aka.ms/tsconfig to read more about this file
  "compilerOptions": {
    // File Layout
    // "rootDir": "./src",
    // "outDir": "./dist",

    // Environment Settings
    // See also https://aka.ms/tsconfig/module
    "module": "nodenext",
    "target": "esnext",
    "types": [],
    // For nodejs:
    // "lib": ["esnext"],
    // "types": ["node"],
    // and npm install -D @types/node

    // Other Outputs
    "sourceMap": true,
    "declaration": true,
    "declarationMap": true,

    // Stricter Typechecking Options
    "noUncheckedIndexedAccess": true,
    "exactOptionalPropertyTypes": true,

    // Style Options
    // "noImplicitReturns": true,
    // "noImplicitOverride": true,
    // "noUnusedLocals": true,
    // "noUnusedParameters": true,
    // "noFallthroughCasesInSwitch": true,
    // "noPropertyAccessFromIndexSignature": true,

    // Recommended Options
    "strict": true,
    "jsx": "react-jsx",
    "verbatimModuleSyntax": true,
    "isolatedModules": true,
    "noUncheckedSideEffectImports": true,
    "moduleDetection": "force",
    "skipLibCheck": true,
  }
}

 -->
