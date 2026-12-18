<p align="center"><img width="96" src="logo.png" alt="" /></p>

# Contractual

**An open-source schema lifecycle manager for OpenAPI and JSON Schema.**

Detect breaking changes, automate versioning and release contracts independently across your services. Give developers and coding agents a reliable foundation for verification.

[Documentation](https://contractual.dev) · [Quickstart](https://contractual.dev/getting-started/quickstart/) · [GitHub Action](https://contractual.dev/github-action/setup/) · [Roadmap](#roadmap) · [Contributing](CONTRIBUTING.md)

## Why Contractual?

Every distributed system relies on contracts. Between microservices, between a backend and its clients, between event producers and consumers.

OpenAPI and JSON Schema give us a standardized way to describe these interfaces. Managing how they evolve is where things get complicated.

Services are deployed independently. Consumers operate on different release cycles. A seemingly harmless change in one repository can break an integration somewhere else.

Contractual brings schema management into your development workflow, making contract changes explicit, versioned and verifiable.

## Your tests pass. What about the client that already shipped?

Imagine an Orders API consumed by a Checkout service.

A coding agent updates an endpoint, modifies the OpenAPI specification and adjusts the corresponding tests. Everything passes.

One small change was made to the `201` response of `POST /orders`.

```diff
  type: object
- required: [id, items]
+ required: [id]
  properties:
    id:
      type: string
    items:
      type: array
      items:
        type: string
```

The updated specification is perfectly valid. So is the following response.

```json
{
  "id": "o-123"
}
```

Meanwhile, the Checkout service still runs this code.

```typescript
const itemCount = order.items.length;
```

Contractual compares the proposed schema against its previously accepted version.

```console
$ contractual diff
orders: 1 change(s) (1 breaking) — suggested bump: major
```

The change becomes visible during development, while there's still time to preserve compatibility or plan a migration.

## Verification in the agentic era

As coding agents take on more responsibility for writing, modifying and testing software, independent verification becomes increasingly important.

**A versioned contract gives us an expectation that existed before the agent started working.**

Contracts serve two complementary purposes.

- **Context before implementation.** Developers and agents can build integrations using explicit, machine-readable interface definitions.
- **Verification after implementation.** Automated checks can evaluate proposed changes against previously established guarantees.

Contractual makes these checks deterministic and accessible through its CLI, GitHub Action and machine-readable reports.

```bash
# Provide structured change information to an agent
contractual diff --format json

# Independently enforce compatibility in CI
contractual breaking
```

The same verification rules apply regardless of who authored the change. Contractual requires no language model or AI provider to perform these checks.

## Features

| Feature | Description |
| --- | --- |
| **Schema validation** | Validate OpenAPI 3.0, OpenAPI 3.1 and JSON Schema documents. |
| **Breaking change detection** | Identify incompatible changes to operations, properties and constraints. |
| **Semantic versioning** | Determine appropriate version increments based on schema changes. |
| **Changesets** | Capture release intent and generate changelogs. |
| **Monorepo support** | Manage multiple contracts with independent versions. |
| **GitHub integration** | Automate compatibility reports, versioning PRs and releases. |
| **Machine-readable reports** | Integrate schema analysis into CI pipelines and agent workflows. |

Use Contractual for public REST APIs, internal microservices, event payloads and structured data exchanged between systems.

> Contractual currently verifies compatibility between declared schemas. Runtime contract testing and consumer testing provide additional evidence about how services behave and how clients use them.

## Getting started

Install the CLI.

```bash
npm install -g @contractual/cli@0.1.0-beta.5
```

Initialize Contractual in a repository containing your existing schemas.

```bash
contractual init
```

Review the detected contracts and validate their definitions.

```bash
contractual contract list
contractual lint
```

Commit `contractual.yaml` and `.contractual/` alongside your schemas to establish the initial baseline.

### Detect changes

After modifying a schema, inspect the differences.

```bash
contractual diff --verbose
```

Check for breaking changes.

```bash
contractual breaking
```

The command exits with code `1` when it detects a breaking change, making it suitable for CI pipelines.

### Prepare a release

Create a changeset describing the modification.

```bash
contractual changeset
```

Preview the resulting versions.

```bash
contractual version --dry-run
```

Apply the version changes locally.

```bash
contractual version
```

Contractual updates the versions, snapshots and changelogs. You control when those changes are committed and released.

[Follow the complete quickstart →](https://contractual.dev/getting-started/quickstart/)

## GitHub Actions

Automate the contract lifecycle through your existing pull request workflow.

### 1. Change a contract

The GitHub Action analyzes schema changes, reports compatibility issues and can automatically generate missing changesets on writable same-repository branches.

### 2. Version your contracts

After changes are merged, the release workflow opens or updates a **Version Contracts** pull request containing the proposed versions, updated snapshots and changelogs.

### 3. Release

Merging the versioning PR can create individual Git tags and GitHub Releases with the corresponding schema files attached.

[Set up the GitHub Action →](https://contractual.dev/github-action/setup/)

## Our vision

**We believe contracts should be managed as first-class dependencies.**

Software ecosystems have mature workflows for declaring dependencies, resolving versions, distributing packages and reviewing upgrades.

We want to bring that experience to the interfaces between services, regardless of programming language, repository structure or package registry.

Imagine a Go service publishing an API contract consumed by a Python microservice and a TypeScript application.

Before introducing a breaking change, developers and coding agents should be able to discover those dependencies, retrieve the exact contract versions consumers rely on and understand the potential impact.

After publication, consumers should receive automated upgrade proposals, complete with schema differences and migration guidance.

These versioned contracts would provide a shared source of context and reproducible inputs for verification across the entire development lifecycle.

## Roadmap

Contractual is currently in beta. The core schema management and release workflow is available today.

### Available today

- [x] OpenAPI and JSON Schema support
- [x] Schema validation and compatibility analysis
- [x] Independent semantic versioning
- [x] Changesets and automated changelogs
- [x] Single-repository and monorepo support
- [x] GitHub Actions and automated releases
- [x] Machine-readable reports

### Planned

- [ ] Schema distribution through existing package registries, starting with GitHub Packages
- [ ] Contract discovery, retrieval and version resolution
- [ ] Producer and consumer dependency management
- [ ] Cross-repository impact analysis
- [ ] Installable Contractual GitHub App
- [ ] Version-aware contract context retrieval for coding agents

### Exploring

- [ ] Dependency manifests and lockfiles
- [ ] Dependabot-style contract upgrade PRs
- [ ] Language-agnostic binary and additional registry adapters
- [ ] MCP integration and agent skills
- [ ] Agent-assisted service discovery and dependency mapping

[Explore the full roadmap →](ROADMAP.md)

## Contributing

Contractual is open source, and contributions are welcome.

We're particularly interested in hearing from teams managing contracts across microservices, public APIs and event-driven architectures.

Have an interesting compatibility case, a workflow you'd like to automate or an idea for the project?

[Open an issue](https://github.com/contractual-dev/contractual/issues) · [Contributing guidelines](CONTRIBUTING.md)

## License

Contractual is released under the [Apache License 2.0](LICENSE).
