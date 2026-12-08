package seeders

import (
 "bb-laundrylink-backend/config"
 "fmt"
)

// PartnerSeeder inserts example listings once. Existing listings and rates are
// never overwritten, so subsequent server starts do not undo database edits.
func PartnerSeeder() error {
 type seed struct {
  key,name,area string; rating float64; reviews int; price,mrp,distance float64; minutes int; image,tag,offer,color string; rates map[string]float64
 }
 entries := []seed{
  {"freshwash","FreshWash Laundry","Patia, Bhubaneswar",4.7,1240,50,70,1.2,30,"/images/bento-freshwash.webp","Most Loved","10% OFF","from-blue-600 to-sky-500",map[string]float64{"Wash & Fold":50,"Ironing":20}},
  {"cleancare","CleanCare Laundry","Kharavela Nagar, BBSR",4.6,980,60,80,2.1,40,"/images/bento-cleancare.webp","Premium Care","Free Pickup","from-cyan-600 to-blue-600",map[string]float64{"Wash & Fold":60,"Dry Cleaning":100}},
  {"smartwash","SmartWash Laundry","IRC Village, BBSR",4.8,2100,45,65,3,50,"/images/bento-smartwash.webp","Best Price","₹45/kg only","from-indigo-600 to-blue-500",map[string]float64{"Wash & Fold":45,"Ironing":22,"Dry Cleaning":110}},
  {"suds","Suds & Shine Hub","Saheed Nagar, BBSR",4.5,760,55,75,1.8,35,"/images/bento-suds.webp","Express","30 Min Express","from-sky-500 to-cyan-400",map[string]float64{"Wash & Fold":55}},
  {"urbanpress","UrbanPress Studio","Jayadev Vihar, BBSR",4.9,1890,70,90,4.2,60,"/images/bento-urbanpress.webp","Top Rated","Premium Finish","from-blue-700 to-indigo-600",map[string]float64{"Dry Cleaning":120,"Ironing":25,"Shoe Care":149}},
  {"ecowash","EcoWash Hub","Nayapalli, BBSR",4.6,640,48,68,2.5,45,"/images/bento-ecowash.webp","Eco Care","Gentle detergents","from-emerald-500 to-teal-500",map[string]float64{"Wash & Fold":48,"Ironing":23}},
 }
 tx, err := config.DB.Begin(); if err != nil { return err }; defer tx.Rollback()
 for _, p := range entries {
  result, err := tx.Exec(`INSERT INTO partners (seed_key,name,area,rating,reviews,price,mrp,distance_km,time_minutes,image,tag,offer,color) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?) ON DUPLICATE KEY UPDATE seed_key=seed_key`,p.key,p.name,p.area,p.rating,p.reviews,p.price,p.mrp,p.distance,p.minutes,p.image,p.tag,p.offer,p.color)
  if err != nil { return fmt.Errorf("insert partner %s: %w",p.key,err) }
  // Only seed rates for newly created records; preserve intentional edits/deletions.
  n, err := result.RowsAffected(); if err != nil { return err }; if n == 0 { continue }
  id, err := result.LastInsertId(); if err != nil { return err }
  for service, rate := range p.rates { if _, err = tx.Exec(`INSERT INTO partner_services (partner_id,service,rate) VALUES (?,?,?)`,id,service,rate); err != nil { return err } }
 }
 return tx.Commit()
}
