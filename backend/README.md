# Backend setup

Configure MySQL with `DB_HOST`, `DB_PORT`, `DB_USER`, `DB_PASSWORD`, and `DB_NAME`, and set `JWT_SECRET` before running `go run .` on port 6060. Apply the SQL `*.up.sql` migrations in numeric order to the selected database before starting the server (for example, `mysql -u USER -p DATABASE < database/migrations/000003_create_partners.up.sql` after migrations 000001 and 000002). The project does not yet include a migration runner. The corresponding down migrations reverse each change; apply them in reverse order when rolling back.

Startup runs the existing user seeder and the partner seeder. Partner seed records are examples, not verified business listings. Seed keys make repeated starts idempotent: existing partners and their service rates are not overwritten. If a seeded partner is deleted entirely, startup will recreate it. Editing partner and partner_services records in MySQL changes the public `GET /api/partners` response, which powers the homepage and dashboard listings and calculator. There is currently no partner administration UI or write API.

Bookings, tracking, wallet, offers, testimonials, and administrative statistics are still design previews and are not made real by this migration. Do not use the sample values for production operations.

## Database-backed home page

Apply migration `000004_create_homepage_design.up.sql` after the earlier migrations, then restart the backend so the homepage seeder runs. If you use `golang-migrate` with an existing tracked database, run `migrate -path "database/migrations" -database "mysql://USER:PASSWORD@tcp(127.0.0.1:3306)/DATABASE" up` from the backend directory. Do not force a migration version unless the earlier schema is confirmed. The seed file is only inserted when no home page exists; startup never replaces an edited design.

The public site reads `GET /api/homepage`. Sign in with an existing admin account and open **Page builder** to change blocks, theme, navigation, footer and SEO, then publish. `PUT /api/admin/homepage` requires a valid JWT and a user whose current database role is `admin`; it rejects stale versions to avoid overwriting another admin's changes. If another admin publishes first, reload the page before making your edits again. Existing local-storage-only admin builder content is not imported automatically. Other admin panels, bookings and payments remain demo-only and are not connected by this change.
