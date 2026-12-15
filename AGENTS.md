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

## Project rules

- Every screen is a route file: `/` is the login, and the signed-in screens (dashboard and one file per module) live under the `_app` layout route, which renders the shell. Why: no state-based page switcher, so each screen has its own URL.
- Screen components live in `src/modules/<module>/`; route files only wire head metadata and the component. Why: keeps the per-module folder structure of the original app.
- Sign-in is Supabase Auth through the generated Supabase client; app code never calls Lovable Auth (`@/integrations/lovable-client`, `@/integrations/auth`), whose generated files are left unused. Why: profiles and database access rules are keyed on Supabase Auth user ids.
- Components sign in, sign out and read the signed-in person only through `src/lib/session.tsx`; the rule for who may enter lives in the pure `decideAccess` in `src/lib/access.ts`. Why: one place for the access rule, testable without a database.
- The `_app` layout (`ssr: false`) is the only screen guard: its `beforeLoad` loads the profile by the authenticated user id and puts `user` in route context. Why: the session lives in the browser.
- Private data is protected by the database's access rules; a server function that returns or changes private data must use `requireSupabaseAuth`. Why: route guards do not protect data.
- Brand colors are the `navy-*` and `gold-*` scales defined in `src/styles.css`; components use those (plus neutral slate/white), never raw hex values. Why: one palette source.
