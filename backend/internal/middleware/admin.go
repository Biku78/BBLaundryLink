package middleware

import (
 "bb-laundrylink-backend/config"
 "net/http"
 "strings"

 "github.com/gin-gonic/gin"
 "github.com/golang-jwt/jwt/v5"
)

// RequireAdmin validates the signed token and checks the current database role,
// rather than trusting a role supplied by the browser or an old token.
func RequireAdmin(c *gin.Context) {
 secret := config.GetEnv("JWT_SECRET", "")
 auth := strings.Fields(c.GetHeader("Authorization"))
 if secret == "" || len(auth) != 2 || !strings.EqualFold(auth[0], "Bearer") {
  c.AbortWithStatusJSON(http.StatusUnauthorized, gin.H{"message":"Authentication required"}); return
 }
 claims := jwt.MapClaims{}
 token, err := jwt.ParseWithClaims(auth[1], claims, func(t *jwt.Token) (interface{}, error) { return []byte(secret), nil }, jwt.WithValidMethods([]string{"HS256"}), jwt.WithExpirationRequired())
 if err != nil || !token.Valid { c.AbortWithStatusJSON(http.StatusUnauthorized, gin.H{"message":"Invalid or expired token"}); return }
 id, ok := claims["user_id"].(float64)
 if !ok || id <= 0 || id != float64(uint64(id)) { c.AbortWithStatusJSON(http.StatusUnauthorized, gin.H{"message":"Invalid token"}); return }
 var role string
 if err := config.DB.QueryRowContext(c.Request.Context(), "SELECT role FROM users WHERE id = ?", uint64(id)).Scan(&role); err != nil || !strings.EqualFold(role, "admin") {
  c.AbortWithStatusJSON(http.StatusForbidden, gin.H{"message":"Admin access required"}); return
 }
 c.Next()
}
