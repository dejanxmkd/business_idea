# PIERZ — development rules

Before every UI task, read README.md, DESIGN.md, design-system/airbnb/USAGE.md, design-system/airbnb/DESIGN.md, the relevant components.html recipes and both upstream skill instructions in .agents/skills/ui-ux-pro-max/SKILL.md and .agents/skills/unslop/SKILL.md. Follow their applicable references; do not claim scripts were run if they were not. Use UI/UX Pro Max before design, official shadcn/ui primitives from src/components/ui for implementation, and Unslop for the final review. Inspect upstream scripts before execution.

Build mobile-first with React, TypeScript, Tailwind CSS, shadcn/ui and Lucide. Use semantic theme tokens, consistent typography and spacing, keyboard accessibility and responsive layouts. Preserve approved design and business rules. Implement only requested features.

Skill files are vendored for project use. Use the GitHub Actions UX audit and production build to verify each change; report actual results.
