# Contractual roadmap

Our goal is to make it as easy to answer **“Which version does checkout depend on?”** as it is to answer **“What changed in Orders?”**

The [README](README.md) covers the current workflow. This page describes where we plan to take it. The sequence reflects dependencies between features. It carries no release dates.

## Available in beta · Review and release a schema

- Lint OpenAPI 3.0/3.1 and JSON Schema files. Compare proposed changes with versioned snapshots and produce machine-readable reports.
- Track multiple named contracts in one repository. Record changesets, preview independent version bumps and write changelogs.
- Use the GitHub Action for pull request feedback, optional changeset creation, Version Contracts PRs and GitHub Releases with optional schema attachments.

The first stable release is intended to cover this workflow. The CLI, Action and the schemas you manage have separate version numbers.

## Planned · Publish and retrieve contracts

A team that owns Orders should be able to give another team an immutable reference to the schema it released.

- Publish OpenAPI and JSON Schema artifacts to GitHub Packages. Handle a first publication and safe retries after partial failure. Reject different contents for an existing version.
- Discover contracts, inspect versions, compare releases and retrieve an exact artifact. Support version ranges and explicit prerelease selection.
- Give consumers CLI commands and programmatic APIs to fetch and update a contract. Record the resolved version and integrity information so CI can reproduce it.

**First useful outcome** — A fresh checkout of the consumer can retrieve the same Orders schema that passed review. Retrying the producer release leaves that version unchanged.

## Planned · Connect producers and consumers

With versions available, a consumer can declare which contracts it uses. A producer can then see who may need to migrate.

- Describe services and contract dependencies in single-service repositories and monorepos. Distinguish declared dependencies from suggested matches.
- Add an installable GitHub App for permission-scoped PR comments, consumer impact reports and release notifications. Keep results available in machine-readable form.
- Provide a worked example organization with a producer, consumers and a monorepo. Include onboarding guidance and a way to correct missing or incorrect relationships.

**First useful outcome** — The Orders PR can identify checkout as a declared consumer, show its resolved version and explain the potential impact. Repositories outside the installation remain unknown.

## Planned · Give agents versioned context

Let a developer or agent request a service's contracts, resolved versions, relevant changes and evidence for dependency links. Build onboarding guidance around the same operations developers can run directly. Preserve the source and version of every result so a reviewer can reproduce it.

**First useful outcome** — An agent can explain why removing a field affects a known consumer and cite the exact schema and comparison it used.

## Exploring

- An MCP interface for contract context retrieval.
- Permission-aware suggestions for undeclared dependencies. A maintainer would confirm a suggested relationship before it becomes a declared dependency.

Schema compatibility is one input to verification. Service behavior, event delivery and business rules still need their own tests.

## How progress is reported

A **plan** describes an intended outcome. **In progress** links to implementation work. A **preview** includes a runnable artifact, installation instructions and limitations. **Released** links to a published version and its documentation.

[Share a use case or report a problem](https://github.com/contractual-dev/contractual/issues). A small pair of schemas and the effect on a client are especially useful. Remove sensitive data first.
