# Architecture decision records

Each record states a decision, the alternative it rejected, and what it costs.
A record is never edited after it is accepted; a changed decision is a new
record that supersedes it. `/sdlc:adr` writes them.

| ADR                                         | Decision                                       | Status   |
| ------------------------------------------- | ---------------------------------------------- | -------- |
| [0001](0001-lenient-response-validation.md) | Validate responses, leniently, with Zod        | accepted |
| [0002](0002-mirror-the-manychat-api.md)     | Mirror ManyChat's API, one method per endpoint | accepted |
| [0003](0003-esm-only-compiled-by-tsc.md)    | Ship ESM only, compiled by `tsc`               | accepted |
| [0004](0004-no-automatic-retries.md)        | Classify failures; never retry them            | accepted |
