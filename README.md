![Fabius — an amber beetle takes flight over a branching network of veins in a leaf](.github/assets/cover.jpg)

# Fabius

**Scout wide. Strike narrow.**

Give an agent a task. Fabius helps it choose the right skills, bring in relevant project context and check the result. [Ariel Shemesh](https://github.com/Ariel-Shemesh) built Fabius around **one router, one shared core and 13 specialists**.

[Install in your agent app](#install-in-your-agent-app) · [Quickstart](QUICKSTART.md) · [Architecture](ARCHITECTURE.md) · [Examples](examples/README.md) · [Interactive skill map](https://fabius-landing.vercel.app)

## What it does

Consider a request to fix a signup form. The agent may need to recover the project’s design decisions, simplify a label and reproduce a mobile layout bug. Fabius separates those responsibilities and asks the agent to check the result against the original request.

1. **Route the task.** Identify the relevant project context, tools, planning and subject expertise.
2. **Apply the right instructions.** Bring in the specialists needed for the job. A wording fix can stay with one specialist.
3. **Show the evidence.** Report what passed, what failed and what the agent could not verify.

The host application supplies the model, tools and permissions. Discovery and behavior vary across hosts, so check which skills loaded in your session.

## Fifteen skills, coordinated

The **router** selects responsibilities and execution depth. **Parcus**, the lean core, keeps the work focused while preserving essential checks.

| Specialist | Responsibility |
| --- | --- |
| Disciplina | Engineering, architecture, debugging and verification |
| Decor | Interfaces, design systems and visual communication |
| Cohors | Agent design, tool contracts and orchestration |
| Archivum | Project records, retrieval and continuity |
| Mercatus | Positioning, copy, launch flows and SEO |
| Praesidium | Defensive security and evidence-based audits |
| Ludus | Game behavior, state machines and interaction |
| Catena | On-chain development and provenance |
| Machina | Deterministic automation and integrations |
| Scientia | Research methods and reproducible analysis |
| Doctrina | Model training, serving and evaluation |
| Fortuna | Sourced market research and risk analysis |
| Concilium | Independent model opinions, review and synthesis |

<img src="assets/readme/fabius-system.svg" alt="The Fabius router coordinates thirteen specialists above the lean core." width="100%" />

## How the project is built

| Component | Implementation |
| --- | --- |
| [Skills](skills/) | Markdown instructions and references for the router, shared core and specialists |
| [Plugin manifest](.claude-plugin/plugin.json) | JSON metadata and paths for skill discovery |
| [Optional runner](runtime/README.md) | JavaScript ES modules on Node.js 22+, with no npm runtime dependencies |
| [Checks](CHECKS.md) and [packaging](scripts/distribution.py) | Bash coordinates verification, Node.js runs structural and runtime checks, and Python builds and inspects distribution archives |

## Install in your agent app

If you came from an older release, use the current repository name `Ariel-Shemesh/fabius` in your plugin manager. The marketplace and plugin names are still `fabius`.

See [Quickstart](QUICKSTART.md) for setup and [Compatibility](COMPATIBILITY.md) for the host checks.

### Claude Code

```text
/plugin marketplace add Ariel-Shemesh/fabius
/plugin install fabius@fabius
/reload-plugins
```

Start a request with `/fabius` to invoke the router.

### Codex

```sh
codex plugin marketplace add Ariel-Shemesh/fabius
codex plugin add fabius@fabius
codex plugin list --marketplace fabius
```

Restart the application or session as directed by the host.

### Grok Build

```sh
grok plugin install Ariel-Shemesh/fabius --trust
grok plugin enable fabius
```

Review a plugin's contents and permissions before trusting it.

### Other instruction-reading hosts

[AGENTS.md](AGENTS.md) is the portable core. Where separately authorized under [LICENSE](LICENSE), load it through the host's supported instruction mechanism. The full method also needs the router, Parcus and the relevant specialist contracts and references.

The portable core alone does not install the specialist library, enable tools or create persistent memory.

## Try a bounded task

```text
Use Fabius to improve this signup page. Preserve the existing brand,
clarify the message, fix the mobile form and verify it in a browser.
Explain which specialists the task needs before editing.
```

For this request, Mercatus can review the wording, Decor can refine the interface and Disciplina can check the implementation. Archivum can recover project context from an authorized record. If the host lacks browser access, the agent should flag the missing mobile check.

[Prepared examples](examples/README.md) show inputs, outputs and verification steps. They illustrate the method without measuring model performance.

## Optional local runner

Standalone use requires separate permission under [LICENSE](LICENSE). With that permission, use Node.js 22 or newer from a complete checkout.

```sh
node runtime/fabius.mjs help
node runtime/fabius.mjs doctor
```

See [runtime/README.md](runtime/README.md) for provider settings and commands. The runner uses local tools and can send requests to external providers. It provides no operating-system sandbox. The doctor command checks configuration. Follow [PROVENANCE.md](PROVENANCE.md) to verify signed release content.

## Evidence and maintenance

Run the offline checks from a full checkout with `bash scripts/verify-all.sh --mode=dev`. [CHECKS.md](CHECKS.md) describes the checks, [CLAIMS.md](CLAIMS.md) documents the scope of supported claims, and [RESEARCH.md](RESEARCH.md) and the [paper index](paper/README.md) collect the research materials.

For changes and issue reports, follow [CONTRIBUTING.md](CONTRIBUTING.md), [SUPPORT.md](SUPPORT.md) and [SECURITY.md](SECURITY.md).

## License

Fabius is publicly readable proprietary work. [LICENSE](LICENSE) provides a narrow personal, non-commercial agent-plugin installation grant. Other reuse, modification, distribution or commercial/client use requires the applicable written permission. Third-party material retains its own terms and attribution.
