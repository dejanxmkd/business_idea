# PIERZ — Customer prototype

Customer-only laundry marketplace for Trójmiasto. No provider or administrator screens, transport or real payment processing.

- [Development rules](AGENTS.md)
- [Setup](SETUP.md)
- [UI/UX Pro Max](.agents/skills/ui-ux-pro-max/SKILL.md)
- [Unslop](.agents/skills/unslop/SKILL.md)

Live: https://dejanxmkd.github.io/business_idea/new-project/

Development scenario controls: append `?demo=1` to the URL. All providers, orders, locations and messaging are demonstration data. Browser storage persists orders and account preferences.

React, TypeScript, Tailwind v4, existing shadcn/Radix controls, Lucide. The latest customer specification requests Headless UI and Icon Monks; the existing agreed shadcn/Lucide stack is retained for this iteration, pending migration. Pricing follows the new specification: standalone main services, combined washing/drying, fixed extras based on total weight brackets.

Plain neutral background; no map API, tiles or zoom controls; illustrative price markers with provider hover cards. Floating navigation and drawer remain. [Visual audit](design-system/pierz/AUDIT.md).

Design source of truth: [DESIGN.md](DESIGN.md). Airbnb-inspired monochrome component system applies across all customer screens.
