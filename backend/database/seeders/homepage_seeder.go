package seeders

import (
 "bb-laundrylink-backend/config"
 _ "embed"
)

//go:embed data/homepage.json
var initialHomepage string

// Existing published content is never overwritten by startup seeding.
func HomepageSeeder() error {
 _, err := config.DB.Exec(`INSERT INTO homepage_design (id, design) VALUES (1, ?) ON DUPLICATE KEY UPDATE id=id`, initialHomepage)
 return err
}
