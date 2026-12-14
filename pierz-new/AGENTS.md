# LALA project instructions

React + TypeScript + Vite + Tailwind CSS v4. Custom UI only. No shadcn, Radix, class-variance-authority, or parallel UI libraries. The previous implementation remains in Git history, not in the active app.

Use the vendored UNSLOP skill in .agents/skills/unslop/ when applicable. Keep the existing UI/UX guides. Original Lala logo, favicon, Icon Monks SVGs and Satoshi from Fontshare are the brand assets. Preserve lime #D4F36A and the latest photo-led hero direction unless the user asks for changes. Do not introduce unrelated features or sections.

Use index.css as the single design-token source. Standard controls: 48px default, 36px compact; radius 10px controls, 16px panels, 28px hero; UI text 14px, secondary 12px, body 16px, hero description 18px desktop / 16px mobile. Satoshi 400 for text and navigation, 500 for headings and actions. Hero title up to 96px. Use reusable Button and Popup components and the shared ui-select, ui-option, ui-check-row, ui-input-wrap classes. No per-instance visual overrides or thick focus borders. Maintain visible keyboard focus and accessible names without visible search labels.

City-first search, one or multiple neighbourhoods or whole city. Display the first selected neighbourhood and N+ additional selections, with a tooltip listing all. No Ready filter or availability badge. Keep CTA text only. Search is a frontend prototype without a washer backend. Existing rating and portraits are illustrative, not verified customer data. Base service is wash and dry, with folding optional.

Build source: app/. GitHub Actions type-checks, builds, runs Playwright desktop/mobile interaction tests and saves screenshots before publishing only pierz-new/ preview. Do not change other projects or overwrite compiled files manually.
