# Project Configuration

## WHAT
- **Project:** FleetServicePro
- **Stack:** Next.js 15 + TypeScript + Tailwind + Supabase
- **Structure:** Single app
  - `src/` - Application source code
  - `docs/` - Architecture docs, decision log, learnings
  - `.claude/skills/` - Reusable agent skills
  - `.claude/commands/` - Slash command shortcuts
- **Key files:** For complex usage, see `docs/architecture.md`

## WHY
- **Purpose:** An SEO-optimized lead generation website for a heavy-duty truck repair and fleet management company serving the greater St. Louis metro area. Features service pages, location-based landing pages (12 cities across IL and MO), and lead capture forms that store prospect information in a database.
- **Problem:** Connects businesses needing heavy-duty truck repair, fleet maintenance, and equipment upfitting services with a trusted local provider in the St. Louis metro region. Solves customer acquisition by capturing qualified leads through organic search traffic.
- **Users:** Business teams (fleet managers, operations managers) in the greater St. Louis area seeking heavy-duty truck repair and fleet maintenance services

## HOW

### Commands
- **Dev server:** `npm run dev`
- **Build:** `npm run build`
- **Test:** `npm test`
- **Lint:** `npm run lint`

### Conventions
- Use TypeScript strict mode; no `any` types
- Prefer named exports over default exports
- Use kebab-case for file names, PascalCase for components
- Write tests for business logic; colocate test files next to source

### Verification
- Always run `npm run lint` before considering a task complete
- Run `npm test` to verify changes do not break existing functionality
- Check `npm run build` succeeds before committing

### Common Mistakes
- Never use `--force` flags without explicit user approval
- Never commit `.env` files; use `.env.example` as a template
- Prefer editing existing files over creating new ones

### Agent Teams
Use `/team-*` commands to spawn coordinated teams for complex work:
- `/team-dev` - Frontend + Backend + Testing specialists (parallel implementation)
- `/team-review` - Security + Performance + Coverage reviewers (parallel code review)
- `/team-research` - Architecture + Competitive + Best Practices analysts (parallel research)
- `/team-debug` - Competing hypothesis investigators (parallel debugging)

**When to use teams vs subagents:**
- Teams: teammates need to communicate, challenge each other, or own separate file domains
- Subagents: focused tasks where only the result matters (research, validation)

**Team rules:**
- Each teammate owns distinct files; never modify another teammate's domain
- Use delegate mode for the lead when all work should be done by teammates
- Require plan approval for risky changes
- Have 5-6 tasks per teammate to keep everyone productive

### References
- Architecture overview: `docs/architecture.md`
- Decision log: `docs/decisions.md`
- Project spec: `SPEC.md`
- Team skills: `.claude/skills/team-*/SKILL.md`
- Team commands: `.claude/commands/team-*.md`

