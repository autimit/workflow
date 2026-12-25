# Security hygiene

Baseline practices for every change, whether or not it looks security-related.

## Secrets

- Never commit secrets: API keys, tokens, passwords, private keys, or connection strings. This includes tests, examples, and documentation.
- Load secrets from environment variables or a secret manager. Keep local files such as `.env` in `.gitignore`.
- Never write secrets to logs, error messages, URLs, or analytics.
- If a secret is committed, revoke and replace it immediately. Removing it from history is not enough, because it may already have been copied.

## Untrusted input

- Treat everything from outside the process as untrusted: request bodies, headers, query strings, file uploads, webhooks, and third-party API responses.
- Validate type, size, and format once, at the boundary. Trust the validated value inside.
- Prefer an allowlist of accepted values to a blocklist of bad ones.
- Use parameterized queries. Never build SQL, shell commands, or file paths by joining strings with user input.
- Encode output for the place where it is shown, such as HTML, attributes, or URLs.

## Least privilege

- Give each token, service account, and user only the permissions it needs.
- Use separate credentials for each service and environment, and prefer short-lived ones.
- Check authorization on the server for every request and every resource.
- Deny by default when a permission is missing or a check fails.

## Comparing secrets

- Compare tokens, signatures, and API keys with a constant-time function from the platform, such as `crypto.timingSafeEqual` in Node.js or `hmac.compare_digest` in Python. A plain `===` can leak information through timing.
- When the inputs can differ in length, hash both to a fixed size first.
- Store passwords with a password hashing algorithm such as Argon2id or bcrypt. A fast hash such as SHA-256 is not suitable for passwords.

## Dependencies

- Add a dependency only when it saves meaningful work. Check that it is maintained and that the package name is exactly right.
- Commit the lockfile, and install from it in CI, for example with `npm ci`.
- Review and apply security updates regularly.
- Remove dependencies that are no longer used.
