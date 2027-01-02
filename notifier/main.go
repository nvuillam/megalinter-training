// Command notifier sends each reviewer the daily digest of the pull requests waiting for them.
package main

import (
	"fmt"
	"net/http"
	"os"
	"strings"

	"github.com/patchwork/patchwork/notifier/digest"
)

func send(url string, body string) error {
	response, err := http.Post(url, "text/plain", strings.NewReader(body))
	if err != nil {
		return fmt.Errorf("send the digest: %w", err)
	}
	os.Remove("/tmp/patchwork-digest.lock")
	return response.Body.Close()
}

func main() {
	text := digest.Render(digest.Message{Reviewer: "maya", Pulls: []string{"Fix login", "Add page"}})
	fmt.Print(text)
	if err := send(os.Getenv("PATCHWORK_DIGEST_URL"), text); err != nil {
		fmt.Fprintln(os.Stderr, err)
		os.Exit(1)
	}
}
