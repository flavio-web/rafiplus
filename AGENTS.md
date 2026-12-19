<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `get_connector_setup_url` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## RafiPlus architecture
- Keep the TanStack Start file router; each workshop section has its own route because navigation and SSR must stay native to this project.
- Place demo entities and company-scoped selectors in `src/components/rafiplus/data.ts`; never imply that mock operations persist or contact external services.
- Share company and theme state through RafiProvider above AppShell so switching companies does not reset the demo session.
- Define all application colors as semantic OKLCH tokens in src/styles.css; keep branded third-party artwork unchanged.
- Store only the theme preference in browser storage; business records remain in-memory mock data until a real data phase is explicitly requested.
- Keep records that several screens change (orders, quotes, appointments, inventory, invoices, vehicles, customers) in RafiProvider state seeded from data.ts; a change in one module must show in the others during the demo session.
- One file per module area in `src/components/rafiplus/` (reception, kanban, quotes, inventory, people, agenda, billing, settings, portal) with shared widgets in `kit.tsx`; route files only mount them, so screens stay independent of the router.
- Put pricing and balance rules as pure functions in data.ts with a test in src/test; screens must not recompute them inline.
- Edit current vehicle records through saveVehicle while preserving their id; historical orders and documents retain their original snapshots to avoid rewriting service history.
- Keep technicians and skills in RafiProvider; an order stores its technicians as a list set through assignTechnicians, because the `technician` label must always mirror that list.
- Every image input uses PhotoSource from kit.tsx (file upload plus live camera capture); never add a bare file input for images, so both options stay available everywhere.
- Read companies from RafiProvider (`companyList`, `saveCompany`), never from the static seed in screens, because the platform admin can register, edit and deactivate them and inactive ones must disappear from pickers.
- Read company categories from RafiProvider (`categories`, `saveCategory`, `removeCategory`); companies reference them by name, so renames and deletions must go through those functions to stay in sync.
- Keep CompanyUser memberships and the user directory in RafiProvider; derive active company ids from memberships so Empresas and Usuarios y roles share one source of truth without changing account roles.
- Keep the City catalog in RafiProvider, with validation and timestamp updates in data.ts; its administrative screen lives in cities.tsx so routes only mount it and demo records remain session-scoped.
