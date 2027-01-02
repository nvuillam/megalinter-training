# Patchwork notifier

Sends each reviewer a daily digest of the pull requests that wait for them. Written by Ravi in Go,
because the digest has to run on the smallest container the platform team offers.

## Run it

```bash
cd notifier
PATCHWORK_DIGEST_URL=https://hooks.example.com/digest go run .
```
