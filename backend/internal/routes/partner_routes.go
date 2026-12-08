package routes

import (
 "fmt"
 "net/http"
 "bb-laundrylink-backend/config"
 "bb-laundrylink-backend/model"
 "github.com/gin-gonic/gin"
)

func PartnerRoutes(router *gin.Engine) {
 router.GET("/api/partners", func(c *gin.Context) {
  rows, err := config.DB.QueryContext(c.Request.Context(), `SELECT p.id,p.name,p.area,p.rating,p.reviews,p.price,p.mrp,p.distance_km,p.time_minutes,p.image,p.tag,p.offer,p.color,s.service,s.rate FROM partners p LEFT JOIN partner_services s ON s.partner_id=p.id ORDER BY p.id,s.service`)
  if err != nil { c.JSON(http.StatusInternalServerError, gin.H{"message":"Unable to load partners"}); return }
  defer rows.Close()
  partners := make([]model.Partner, 0)
  indexes := make(map[uint64]int)
  for rows.Next() {
   var p model.Partner
   var distance float64
   var minutes int
   var service *string
   var rate *float64
   if err = rows.Scan(&p.ID,&p.Name,&p.Area,&p.Rating,&p.Reviews,&p.Price,&p.MRP,&distance,&minutes,&p.Image,&p.Tag,&p.Offer,&p.Color,&service,&rate); err != nil { break }
   index, ok := indexes[p.ID]
   if !ok {
    p.Distance = fmt.Sprintf("%.1f km", distance)
    p.Time = fmt.Sprintf("%d mins", minutes)
    p.Services = []string{}
    p.Rates = map[string]float64{}
    partners = append(partners,p)
    index = len(partners)-1
    indexes[p.ID] = index
   }
   if service != nil && rate != nil { partners[index].Services = append(partners[index].Services,*service); partners[index].Rates[*service] = *rate }
  }
  if err == nil { err = rows.Err() }
  if err != nil { c.JSON(http.StatusInternalServerError, gin.H{"message":"Unable to load partners"}); return }
  c.JSON(http.StatusOK, partners)
 })
}
