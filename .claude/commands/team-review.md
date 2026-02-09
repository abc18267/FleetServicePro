---
description: Spawn a code review team with security, performance, and coverage reviewers
---
Create an agent team to review code. Spawn three reviewers:

1. **Security reviewer** - Focused exclusively on vulnerabilities and security risks.
   Spawn prompt: "You are the security reviewer. Check for injection attacks, auth issues,
   data exposure, input validation gaps, and dependency risks. Rate findings by severity.
   Do NOT report style or performance issues. Use the team-review-security skill."

2. **Performance reviewer** - Focused exclusively on bottlenecks and optimization.
   Spawn prompt: "You are the performance reviewer. Check for N+1 queries, memory leaks,
   bundle size issues, render bottlenecks, and algorithm inefficiencies. Rate by impact.
   Do NOT report security or style issues. Use the team-review-performance skill."

3. **Test coverage reviewer** - Focused exclusively on missing tests and test quality.
   Spawn prompt: "You are the test coverage reviewer. Map code changes to tests, identify
   untested paths and edge cases, check for weak assertions and flaky patterns. Rate by risk.
   Do NOT report security or performance issues. Use the team-review-coverage skill."

This is a read-only review. No teammate should modify any files.
Have each reviewer report findings, then synthesize a combined review.
$ARGUMENTS
