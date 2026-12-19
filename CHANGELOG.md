# Changelog

All notable changes to this project are recorded here, following Keep a Changelog and Semantic Versioning.

## [Unreleased]

### Added

- `AGENTS.md` with the repository layout, commands and the shared repository standard.

## [0.1.2] - 2026-12-05

### Changed

- The dot moved from above the prompt to the right side of the prompt footer, closer to the model selector in the desktop app.

## [0.1.1] - 2026-12-05

### Changed

- The indicator is now a single dot: green for a marker with a value, red for an empty one.

### Fixed

- In a new session nothing showed until the first reply finished. The mod now also looks at tool calls until it has an answer.

## [0.1.0] - 2026-12-05

### Added

- Indicator above the prompt for sessions whose `atis` marker has a value.

[Unreleased]: https://github.com/cayleb-james2008/checkpoint-check/compare/v0.1.2...HEAD
[0.1.2]: https://github.com/cayleb-james2008/checkpoint-check/releases/tag/v0.1.2
