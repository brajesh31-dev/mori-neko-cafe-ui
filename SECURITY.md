# Security policy

Mori Neko Cafe's original six standalone chapters are local browser demonstrations, not transactional software. No authentication, ordering, payments, booking, customer database or external tracking is implemented by the audited chapter scripts. This is not a guarantee of absence of all vulnerabilities or an operational food-safety tool.

## Report privately

Use the repository Security tab's private vulnerability reporting when available. If not enabled, request a private maintainer contact route without revealing exploit details publicly. Include affected chapter/path/commit, browser, synthetic reproduction, expected/actual result and impact; redact real names, credentials, cookies, download paths and customer data. Avoid submitting secrets in public issues or attachments. Do not test against unrelated systems or furnish real payment data.

## Relevant surfaces

- Party labels and any future input must remain literal text (existing label rendering uses textContent). Test harmless synthetic markup-like text without publishing sensitive content.
- Blob downloads include only explicit current fictional model data; filenames and MIME types are fixed, object URLs are revoked. Verify no unexpected upload or URL execution.
- Gallery iframe uses same-origin sizing; preserve correct standalone path and frame title. Avoid introducing an unreviewed cross-origin bridge.
- Review dependency changes, workflow permission boundaries and pinned actions. Existing browser test installation is a build-time dependency, not an application network requirement.
- Code-only artifacts must exclude artwork/media, personal data and non-whitelisted files. Follow exact source and archive evidence.

Maintainers assess reproducibility, severity and fix scope, report actual verified results, and coordinate disclosure with the reporter. No guaranteed response SLA or unsupported version promise. See [privacy](docs/privacy.md), [testing](docs/testing.md), [governance](docs/governance.md).
