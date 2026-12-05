---
status: standing
---

# 000 — Constitution

Non-negotiable principles for this repository. Every spec, ADR and pull request
is checked against this document. Changing a principle requires an ADR that
supersedes the relevant clause.

## C1. No private data in version control

Data from a real ManyChat account (subscribers' names, phone numbers, email
addresses, custom field values, page and flow ids) and API tokens never enter
git history, including as test fixtures, examples or commit messages. Fixtures
are written in English and invented.

_Enforced by:_ `.gitignore` + CI secret scanning (gitleaks). Review for
anything a scanner cannot recognise as a secret.
_Rationale:_ scrubbing history later is unreliable; never committing is the
only guarantee that holds.

## C2. Nothing the library produces carries personal data or the token

The library writes no console output: it reports by throwing. Its errors carry
the endpoint, the HTTP status and ManyChat's own message, never the request's
parameters or the API token, which is held where logging an instance cannot
reach it.

_Enforced by:_ review, and the `no-console` lint rule.
_Rationale:_ a caller logs what the library throws, into places with weaker
access control than the ManyChat account it describes.

## C3. Every response is validated at the boundary

Every ManyChat response is parsed against a Zod schema before it is returned,
leniently, strict only about what the return type promises (ADR-0001). Types
are inferred from the schema, not written twice.

_Enforced by:_ review; each schema has a test with a malformed response.

## C4. Fail closed

A response the library cannot read as the promised type throws, and is never
returned half-validated. Invalid options are refused when the client is built.
No failure is retried behind the caller's back (ADR-0004).

_Enforced by:_ a test per failure path.

## C5. Tests assert against specs, not implementation

A behavioural test cites the spec clause it enforces. A test that breaks
because a spec changed is a finding, not a test to update mechanically. This
applies to specs written from adoption on; the endpoint tests predate specs.

_Enforced by:_ the spec-index check in CI: an `implemented` spec with no citing
test fails the build.

## C6. English in the repository

Code, comments, tests, commit messages, specs and ADRs are in English. The
library has no user-facing copy of its own.

_Enforced by:_ review, and the non-English check in `/sdlc:open-pr`.
