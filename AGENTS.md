# AGENTS.md

This is a StartOS service-package repository — it builds a `.s9pk` for StartOS.

Develop it inside a StartOS packaging workspace created by `start-cli s9pk init-workspace`,
which provides the packaging guide and agent context one level up. If you're reading this in a
bare clone with no workspace, the full guide is at <https://docs.start9.com/packaging>.

## This repo

- **Don't lower electrs's version floor.** Earlier revisions drop the bitcoind connection under Canary's address-history queries and land in a restart loop.
- **Keep the explorer lookups' `.catch(() => [])`.** An uninstalled explorer must degrade to "no links", never to a failed start.
- **Provision the ntfy publisher only from the ntfy dependency's `withInit`, and write the token from there, never from `setupMain`.** Provision Publisher is `access: 'dependent'` and mints a new token on every run.
