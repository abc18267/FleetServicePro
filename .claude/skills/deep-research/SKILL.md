---
name: deep-research
description: Research a topic thoroughly using codebase exploration,
  web search, and file analysis. Use when asked to investigate,
  research, or explore a topic in depth.
context: fork
agent: Explore
---

# Deep Research Skill

## When to Use
- User asks to research, investigate, or explore a topic
- Need to understand how something works across multiple files
- Gathering information before making architectural decisions

## Instructions
Research $ARGUMENTS thoroughly:
1. Find relevant files using Glob and Grep
2. Read and analyze the code or content
3. Search the web for current best practices if needed
4. Summarize findings with specific file references

## Guardrails
- Do not modify any files during research
- Always cite specific file paths and line numbers
- If the topic is too broad, ask the user to narrow the scope
- Summarize findings concisely; link to files for detail
