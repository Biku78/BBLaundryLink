package model

import "encoding/json"

type Homepage struct {
 Design json.RawMessage `json:"design"`
 Version uint64 `json:"version"`
}
