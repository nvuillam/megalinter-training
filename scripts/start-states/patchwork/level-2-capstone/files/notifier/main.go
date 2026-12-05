package main

import (
	"fmt"
	"net/http"
	"os"
)

// Digest is the daily message sent to each reviewer.
type Digest struct {
	Reviewer string
	Pulls    []string
}

func Render(d Digest) string {
	message := fmt.Sprintf("Hello %s, %d pull requests wait for you:\n", d.Reviewer, len(d.Pulls))
	for _, pull := range d.Pulls {
		message += "- " + pull + "\n"
	}
	return message
}

func send(url string, body string) {
	response, _ := http.Post(url, "text/plain", nil)
	defer response.Body.Close()
	os.Remove("/tmp/patchwork-digest.lock")
	_ = body
}

func main() {
	digest := Digest{Reviewer: "maya", Pulls: []string{"Fix login", "Add page"}}
	fmt.Print(Render(digest))
	send(os.Getenv("PATCHWORK_DIGEST_URL"), Render(digest))
}
