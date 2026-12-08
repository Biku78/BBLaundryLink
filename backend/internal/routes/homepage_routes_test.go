package routes

import (
 "encoding/json"
 "testing"
)

func TestValidHomepage(t *testing.T) {
 cases := []struct { name string; input string; want bool }{
  {"valid", `{"blocks":[{"id":"one","type":"text"}],"theme":{},"nav":{},"footer":{}}`, true},
  {"missing blocks", `{"theme":{},"nav":{},"footer":{}}`, false},
  {"invalid block", `{"blocks":[{"id":"","type":"text"}],"theme":{},"nav":{},"footer":{}}`, false},
  {"invalid json", `{`, false},
 }
 for _, tc := range cases { t.Run(tc.name,func(t *testing.T){ if got:=validHomepage(json.RawMessage(tc.input)); got!=tc.want { t.Fatalf("got %v, want %v",got,tc.want) } }) }
}
