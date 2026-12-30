# Working on Zwaggen

Start with [design intent](ARCHITECTURE.md) and the relevant [rules](docs/rules/index.md). Use [TODO](docs/TODO.md) to find outstanding tasks and the [roadmap](docs/roadmap/README.md) for suggested priorities. A selected user task takes precedence over backlog ordering.

- Search the [spec index](docs/architecture/spec-index.md) for the affected area. Check later decisions, commit bodies, current code and tests before relying on a historical spec. A completed plan may have been superseded.
- Preserve the editable contract, references, ordered inheritance and the upgrade path. See [document ownership](docs/architecture/decisions/ADR-001.md) and [effective fields](docs/architecture/decisions/ADR-002.md). The validation IR and engine are proposals.
- Select checks from the [compatibility guide](docs/architecture/compatibility.md). Use synthetic credentials and inspect final artifacts when testing sharing. Never include real secrets in fixtures or logs.
- From the repository root with the pinned pnpm, run `pnpm --filter @zwaggen/core lint` and `pnpm --filter @zwaggen/core test` for schema changes. Rebuild Core before testing dependent packages. See [.github/workflows/test.yml](.github/workflows/test.yml) for package-specific checks.
- When a decision changes during implementation, record its outcome and trade-offs near the affected design. Report remaining gaps separately from verified behavior.

## Delivery

- Keep ongoing specs and plans in `docs/specs/active/` and `docs/plans/active/`. When shipped, move them to the corresponding `done/` directories and update the TODO and spec index. Preserve historical rationale when decisions change.
- Use a feature branch and a pull request for integration. Never push directly to `main`. Leave merging, version bumps, tagging and publication to the maintainer unless explicitly requested.
