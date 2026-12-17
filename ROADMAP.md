# Contractual roadmap

**What can we verify before one service changes a contract another service depends on?**

An agent working on Orders can change a handler, its OpenAPI document and its tests in one pull request. Checkout may have shipped months ago. Its expectations live outside that PR.

Contractual already checks a proposed schema against a saved version. Our direction is to **manage contracts as versioned dependencies across services**. Developers and agents should be able to retrieve the exact contract a consumer selected, check a proposed change against it and review the migration on both sides.

## Available in beta · Verify a change in one repository

- Lint OpenAPI 3.0/3.1 and JSON Schema files. Compare changes with versioned snapshots and export machine-readable reports.
- Track several named contracts in one repository. Record changesets, preview independent versions and write changelogs.
- Use the GitHub Action for PR feedback, optional changeset creation, Version Contracts PRs and GitHub Releases with optional schema attachments.

The [README](README.md) covers this workflow. A schema diff can show that a response field is no longer guaranteed. The beta cannot list the services that read it.

## Planned · Make released contracts reproducible

### Publish through existing registries

A team should be able to review a release plan for several contracts, version each independently and publish the approved artifacts together. Start with a GitHub Packages adapter for OpenAPI and JSON Schema. Handle first publication, retry partial failures safely and reject different contents for an existing version.

Keep the contract identity and comparison rules consistent across registries. An adapter handles the registry's package format, authentication and transport. Provide CLI commands and programmatic APIs to discover, inspect, compare and retrieve contracts, including version ranges and explicit prerelease selection.

### Record what each consumer selected

A consumer should be able to declare the versions it accepts and reproduce the exact artifact it reviewed. One proposed design uses two files.

| Proposed file | Question it answers | Example |
| --- | --- | --- |
| A manifest, possibly `contractual.json` | What does this service provide or depend on? | Checkout accepts Orders `^1.4.0`. |
| A lockfile | Which artifact did this checkout resolve? | Orders `1.4.2` from a specific registry, with a content digest. |

The names and format are open design questions. The beta uses `contractual.yaml` and `.contractual/`. No configuration migration is required.

A clean checkout should retrieve the same bytes on a developer's laptop, in an agent workspace and in CI. A lockfile pins the schema used for verification. It cannot pin the behavior of a remote service.

## Planned · Warn producers before merge

Give an installable GitHub App access to selected repositories. Use explicit declarations to connect producers and consumers in a monorepo or across repositories. Where a resolved version is available, compare the candidate with that version as well as the producer's own baseline.

**Example of a future Orders PR comment**

> Checkout depends on Orders `1.4.2`. In that version, every successful `POST /orders` response includes `items`. This change would allow the field to be omitted. Check how Checkout handles a missing list before rolling out the change.
>
> Evidence comes from the dependency declaration, the resolved contract and the schema diff. Checkout's tests have not run.

A declared dependency identifies a consumer to investigate. Evidence that it reads a particular field or fails a test should be reported separately. Show incomplete coverage when repositories are inaccessible or dependency information is missing.

Make the same findings available as machine-readable reports. Add release notifications and a worked example organization that includes a monorepo and independently maintained consumers.

## Planned · Give agents the same evidence as reviewers

Before implementation, let an agent retrieve the consumer's exact schema and relevant operations. During review, give it the candidate diff, dependency evidence and source versions. An agent can explain the risk, suggest a migration and propose a test. CI should be able to repeat the comparison from the same inputs without a model.

## Exploring · Propose updates in consumer repositories

After a release, a Dependabot-style workflow could open a PR in Checkout with the proposed contract update, schema diff, migration guidance and results from Checkout's own checks.

- For an allowed update from `1.4.2` to `1.5.0`, propose the new lockfile entry and digest.
- For `2.0.0` outside `^1.4.0`, flag the need for a migration. Any proposal to widen the accepted range should be explicit and reviewed.

A consumer PR helps coordinate adoption. A producer still needs a rollout plan for clients using the old API.

## Exploring · Support more ecosystems

We are considering a standalone, language-independent binary and adapters for package ecosystems such as Python and Go. A Python producer and a Go consumer should be able to verify the same contract without adopting each other's build tools. GitHub Packages is the first planned integration.

Other ideas include an MCP interface for context retrieval and onboarding skills that suggest possible dependencies from accessible source code. Keep inferred relationships separate from confirmed declarations.

## How progress is reported

A **plan** describes an intended outcome. **In progress** links to implementation work. A **preview** includes a runnable artifact, installation instructions and limitations. **Released** links to a published version and its documentation. The order above expresses dependencies between features, with no promised release dates.

[Share a use case](https://github.com/contractual-dev/contractual/issues). A pair of schemas and a small example of how a client uses the changed field are especially useful. Remove sensitive data first.
