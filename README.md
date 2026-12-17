<p align="center"><img width="96" src="logo.png" alt="" /></p>

# Contractual

**Contractual is an open-source schema lifecycle manager for OpenAPI and JSON Schema.** It compares a proposed change with the last version you recorded, flags compatibility risks in review, and turns accepted changes into versioned releases.

[Quickstart](https://contractual.dev/getting-started/quickstart/) · [GitHub Action](https://contractual.dev/github-action/setup/) · [Roadmap](ROADMAP.md) · [Contributing](CONTRIBUTING.md)

**Beta** · Node.js 22.12+ · MIT

## What could break?

A checkout client calls `POST /orders` and reads `order.items.length`. A change to the Orders service makes `items` optional in the `201` response. The new OpenAPI document is valid. A response without `items` is now valid too. The existing client can still crash.

```diff
- required: [id, items]
+ required: [id]
```

Contractual compares that change with the saved schema and reports the lost guarantee.

```text
orders: 1 change(s) (1 breaking) — suggested bump: major
```

The reviewer can keep the guarantee, or plan a migration and release a new major version. The same review works for an internal service, a public REST API, or an event payload described by JSON Schema.

## Try it in a repository

Start with the **last accepted** schema. If you already edited the file, initialize on the base branch first. The [standalone example](https://contractual.dev/getting-started/quickstart/) includes the full Orders spec.

```sh
npm install -g @contractual/cli@0.1.0-beta.5
contractual init
contractual contract list
contractual lint
```

Check the detected names, paths and starting versions. Commit `contractual.yaml` and `.contractual/` with the original schemas. Now edit a schema and inspect the result.

```sh
contractual diff --verbose
contractual breaking
```

`breaking` exits with code `1` when it detects a breaking change. For an intentional change, document the migration and preview the release.

```sh
contractual changeset
contractual version --dry-run
```

Review the generated Markdown in `.contractual/changesets/`. Explain what consumers need to do. A changeset records release intent. It does **not** override a failing compatibility check.

## From pull request to release

1. **Change PR.** Commit the schema and changeset together. The GitHub Action can comment on the diff and generate a missing changeset on a writable same-repository branch.
2. **Version Contracts PR.** After merge, the release workflow collects pending changesets and proposes versions, snapshots and changelog entries. Review them together.
3. **Release.** Merging the version PR can create per-contract tags and GitHub Releases with the schema files attached.

Prefer a local release? Run `contractual version`, inspect the resulting files, and commit them yourself. The CLI leaves Git operations to you.

## Where it fits

| You own | What the beta checks |
| --- | --- |
| An OpenAPI 3.0 or 3.1 document | Structural changes to operations, requests and responses |
| A JSON Schema for a message or data payload | Changes to the schema, including properties and constraints |
| Several contracts in a monorepo | Each named contract against its own snapshot, with independent versions |

Contractual checks the **declared schema**. Keep runtime tests for what a service actually returns and consumer tests for what clients depend on. A clean diff alone cannot establish either.

### Working with coding agents

An agent can update a handler, its schema and its tests in one PR. The tests can all agree with the new behavior while the deployed client still expects the old response. Keep the accepted snapshot under review and give the agent `contractual diff --format json`. Run `contractual breaking` independently in CI against the reviewed baseline.

## Where we're going

The next step is to make released contracts easy to find and use across repositories. GitHub Packages publication, consumer retrieval and dependency reports are [planned work](ROADMAP.md). Today you can download schema assets from configured GitHub Releases.

[Report an issue](https://github.com/contractual-dev/contractual/issues) · [Release policy](RELEASING.md) · [MIT license](LICENSE)
