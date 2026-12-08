# Backend setup

Configure MySQL with `DB_HOST`, `DB_PORT`, `DB_USER`, `DB_PASSWORD`, and `DB_NAME`, and set `JWT_SECRET` before running `go run .` on port 6060. Apply the SQL `*.up.sql` migrations in numeric order to the selected database before starting the server (for example, `mysql -u USER -p DATABASE < database/migrations/000003_create_partners.up.sql` after migrations 000001 and 000002). The project does not yet include a migration runner. The corresponding down migrations reverse each change; apply them in reverse order when rolling back.

Startup runs the existing user seeder and the partner seeder. Partner seed records are examples, not verified business listings. Seed keys make repeated starts idempotent: existing partners and their service rates are not overwritten. If a seeded partner is deleted entirely, startup will recreate it. Editing partner and partner_services records in MySQL changes the public `GET /api/partners` response, which powers the homepage and dashboard listings and calculator. There is currently no partner administration UI or write API.

Bookings, tracking, wallet, offers, testimonials, and administrative statistics are still design previews and are not made real by this migration. Do not use the sample values for production operations.
