# Prototype Instructions

Run the local server yourself and open the preview in the in-app browser. Do not give the user server-start instructions when you can run it.

Before making substantial visual changes, use the Product Design plugin's `get-context` skill when the visual source is unclear or no longer matches the current goal. When the user gives durable prototype-specific design feedback, preferences, or decisions, record them in `AGENTS.md`.

When implementing from a selected generated mock, treat that image as the source of truth for layout, component anatomy, density, spacing, color, typography, visible content, and hierarchy.

## Prototype Decisions

- Keep visible text high-contrast and crisp; avoid translucent copy areas or blur effects that make Chinese body text look gray.
- The reasoning model choices should be GPT-5.5 based, with `gpt-5.5-retail` as the default. Do not show non-GPT-5.5 reasoning models in this prototype.
- The visual model choices should all be Image2 based. Do not show non-Image2 visual models in this prototype.
- Product image upload must be a real working input: selected files should display a preview, read file metadata, and affect generated analysis/copy.
- Product image upload should expose an obvious clickable `选择图片文件` button, not rely on a fully transparent file input overlay.
- Every sample in the quick-load dropdown must be directly usable and must generate complete copy without additional manual fields. Include a womenwear sample for apparel workflows.
- `/site` should act as a temporary product-detail-page preview for the latest generated result, with a fallback usable womenwear preview when no result has been generated yet.
- `/site`, `/detail`, and `/xhs` should use the current generated product image for every annotated/detail visual. Do not keep a fixed old detail image after Image2 generates a new product image.
- Detail labels should use generic retail product language such as product hero image, core selling point, material detail, functional structure, edge finish, and specification reference. Avoid category-specific labels unless the user explicitly asks for that category.
- The temporary site entry in the workbench should be an image entry with a thumbnail, not a text-only `/site` button.
- Keep the result pipeline focused on retail output: replace generic risk boilerplate with a visible爆款评分 module using ecommerce benchmark signals such as category demand, competition pressure, search terms, conversion hooks, and live-commerce cues.
- Quick-load samples should cover a wider retail set, including beauty, drink, shoes, appliances, womenwear, menswear, snacks, home textiles, mother/baby, pet, jewelry, luggage, and digital accessories.
