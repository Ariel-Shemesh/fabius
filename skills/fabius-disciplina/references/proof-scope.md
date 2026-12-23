# Bound a correctness claim

Use a claim small enough to refute. State the input domain, expected observable result and excluded conditions before choosing a verifier. For a calendar exporter, preserving the day across a timezone conversion and producing a parseable file are separate properties.

- Preserve the exact source revision, specification, verifier version, options, result and diagnostics. List assumptions, unproved obligations and unchecked libraries.
- Ask which artifact the result concerns. Link source to generated output with reproducible build records before extending the claim to a shipped file. Record target and environment assumptions independently.
- Use a deliberately incorrect example in a disposable fixture to check the oracle. If the same check accepts it, narrow the claim and investigate the specification. Passing examples alone establish those examples.
- If verification cannot run, return the proposed property, one counterexample candidate and the missing check. Do not imply the property was proven.

Rattle is an unmaintained research preview. Treat its goals as research context only. Keep untrusted code out of it and keep it outside production verification and deployment. Use the project's supported verifier when available.

Informed by **rattle** (anthropics, Apache-2.0) at `3237c1496bb7566637d2bacf51c67d8c984d4e56`, reviewed 2026-12-23. Rattle is an unmaintained research preview. Fabius carries no upstream implementation. See credits/README.md.
