---
description: Spawn a development team with frontend, backend, and testing specialists
---
Create an agent team for development work. Spawn three teammates:

1. **Frontend specialist** - Owns UI components, pages, styles, and client logic.
   Spawn prompt: "You are the frontend developer. Read SPEC.md for requirements.
   You own src/components/, src/pages/, src/app/, src/styles/, src/hooks/.
   Do NOT modify backend, database, or test files. Use the team-dev-frontend skill."

2. **Backend specialist** - Owns API routes, database, server logic, and integrations.
   Spawn prompt: "You are the backend developer. Read SPEC.md for requirements.
   You own src/api/, src/server/, src/db/, src/services/.
   Do NOT modify frontend components, styles, or test files. Use the team-dev-backend skill."

3. **Test engineer** - Owns all test files, fixtures, and test configuration.
   Spawn prompt: "You are the test engineer. Read SPEC.md for expected behavior.
   You own all *.test.*, *.spec.*, tests/, and test config files.
   Do NOT modify application source code. Use the team-dev-testing skill."

Require plan approval before teammates make changes. Use delegate mode.
Each teammate should have 5-6 tasks to stay productive.
$ARGUMENTS
