---
description: Run the deployment checklist before shipping
---
Before deploying, verify the following:
1. Run `npm run lint` and fix any issues
2. Run `npm test` and ensure all tests pass
3. Run `npm run build` and confirm it succeeds
4. Check `git status` for uncommitted changes
5. Review the diff against main branch
6. If all checks pass, confirm with the user before pushing
