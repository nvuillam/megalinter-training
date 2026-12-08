// Command notifier sends a reviewer the daily digest of the pull requests waiting for them.
package main

import (
	"errors"
	"fmt"
	"io/fs"
	"net/http"
	"os"
	"strings"

	"github.com/patchwork/patchwork/notifier/digest"
)

func send(url string, body string) (err error) {
	response, err := http.Post(url, "text/plain", strings.NewReader(body))
	if err != nil {
		return fmt.Errorf("send the digest: %w", err)
	}
	defer func() {
		if closeErr := response.Body.Close(); err == nil {
			err = closeErr
		}
	}()
	if response.StatusCode >= http.StatusMultipleChoices {
		return fmt.Errorf("send the digest: %s", response.Status)
	}
	if err := os.Remove("/tmp/patchwork-digest.lock"); err != nil && !errors.Is(err, fs.ErrNotExist) {
		return fmt.Errorf("remove the lock: %w", err)
	}
	return nil
}

func main() {
	text := digest.Render(digest.Message{Reviewer: "maya", Pulls: []string{"Fix login", "Add page"}})
	fmt.Print(text)
	if err := send(os.Getenv("PATCHWORK_DIGEST_URL"), text); err != nil {
		fmt.Fprintln(os.Stderr, err)
		os.Exit(1)
	}
}
