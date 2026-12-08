package routes

import (
 "bb-laundrylink-backend/config"
 "bb-laundrylink-backend/internal/middleware"
 "bb-laundrylink-backend/model"
 "encoding/json"
 "net/http"

 "github.com/gin-gonic/gin"
)

func HomepageRoutes(router *gin.Engine) {
 router.GET("/api/homepage", func(c *gin.Context) {
  var page model.Homepage
  if err := config.DB.QueryRowContext(c.Request.Context(), `SELECT design,version FROM homepage_design WHERE id=1`).Scan(&page.Design,&page.Version); err != nil {
   c.JSON(http.StatusServiceUnavailable, gin.H{"message":"Homepage is unavailable"}); return
  }
  c.JSON(http.StatusOK, page)
 })
 router.PUT("/api/admin/homepage", middleware.RequireAdmin, func(c *gin.Context) {
  c.Request.Body = http.MaxBytesReader(c.Writer, c.Request.Body, 512*1024)
  var req model.Homepage
  if err := c.ShouldBindJSON(&req); err != nil || req.Version == 0 || !validHomepage(req.Design) {
   c.JSON(http.StatusBadRequest, gin.H{"message":"Invalid homepage design"}); return
  }
  result, err := config.DB.ExecContext(c.Request.Context(), `UPDATE homepage_design SET design=?,version=version+1 WHERE id=1 AND version=?`, string(req.Design), req.Version)
  if err != nil { c.JSON(http.StatusInternalServerError, gin.H{"message":"Unable to publish homepage"}); return }
  count, err := result.RowsAffected()
  if err != nil { c.JSON(http.StatusInternalServerError, gin.H{"message":"Unable to publish homepage"}); return }
  if count == 0 { c.JSON(http.StatusConflict, gin.H{"message":"The homepage changed. Reload it before publishing again."}); return }
  c.JSON(http.StatusOK, model.Homepage{Design:req.Design, Version:req.Version+1})
 })
}

func validHomepage(raw json.RawMessage) bool {
 var page struct {
  Blocks []json.RawMessage `json:"blocks"`
  Theme json.RawMessage `json:"theme"`
  Nav json.RawMessage `json:"nav"`
  Footer json.RawMessage `json:"footer"`
 }
 if json.Unmarshal(raw, &page) != nil || page.Blocks == nil || len(page.Blocks) > 100 || len(page.Theme) == 0 || len(page.Nav) == 0 || len(page.Footer) == 0 { return false }
 for _, rawBlock := range page.Blocks {
  var block struct { ID string `json:"id"`; Type string `json:"type"` }
  if json.Unmarshal(rawBlock, &block) != nil || block.ID == "" || block.Type == "" { return false }
 }
 return true
}
