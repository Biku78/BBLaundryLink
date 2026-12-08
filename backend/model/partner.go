package model

// Partner is a public listing. Rates are keyed by service name.
type Partner struct {
 ID uint64 `json:"id"`
 Name string `json:"name"`
 Area string `json:"area"`
 Rating float64 `json:"rating"`
 Reviews int `json:"reviews"`
 Price float64 `json:"price"`
 MRP float64 `json:"mrp"`
 Distance string `json:"distance"`
 Time string `json:"time"`
 Image string `json:"img"`
 Tag string `json:"tag"`
 Offer string `json:"offer"`
 Color string `json:"color"`
 Services []string `json:"services"`
 Rates map[string]float64 `json:"rates"`
}
