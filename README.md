<p align="center"><img width="96" src="logo.png" alt="" /></p>

# Contractual

**Contractual is an open-source schema lifecycle manager for OpenAPI and JSON Schema.** It helps developers and coding agents verify schema changes against a reviewed version, catch breaking changes in pull requests and release each contract independently.

[Quickstart](https://contractual.dev/getting-started/quickstart/) · [GitHub Action](https://contractual.dev/github-action/setup/) · [Roadmap](ROADMAP.md) · [Contributing](CONTRIBUTING.md)

**Beta** · Node.js 22.12+ · MIT

## Your tests pass. What about the client that already shipped?

An agent can change a handler, rewrite its tests and update the schema in one PR. All three can agree while a client in another repository still depends on yesterday's response. A versioned contract gives CI an independent check.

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

## Verification in an agent workflow

Give the agent the accepted schema and the output of `contractual diff --format json`. Ask it to show one payload the change would allow and explain how a client might handle it. In the Orders example, `{"id":"o-123"}` becomes a valid success response.

Run `contractual breaking` independently in CI. Review edits to the snapshots and check configuration separately from the feature. That keeps the comparison meaningful even when the author also wrote the tests.

## Where we're going

**We want teams to manage contracts as dependencies across services.** Before merging a change to Orders, a reviewer should be able to see which version Checkout selected and which guarantees would change for it. After release, Checkout should be able to review an upgrade in its own repository.

Our [roadmap](ROADMAP.md) covers publishing through existing registries, starting with GitHub Packages, and giving people, agents and CI the same versioned inputs. Consumer manifests, lockfiles and automated update PRs are future work. The beta uses local snapshots and can attach schemas to GitHub Releases.

[Report an issue](https://github.com/contractual-dev/contractual/issues) · [Release policy](RELEASING.md) · [MIT license](LICENSE)
