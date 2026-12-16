# Roles and permissions

The contract has two roles, stored at `initialize`.

- **Admin** manages configuration, pause state, history pruning, retention and role changes.
- **Operator** submits outages for SLA calculation.

Privileged methods take a `caller` argument and compare it with the stored role
address, returning `Unauthorized` when they differ. This comparison is not a
signature check: apart from `verify_admin_auth`, these methods do not call
`require_auth()`. Integrators should not treat a successful call as proof that the
role holder signed it.

## Methods by role

| Role | Methods |
| --- | --- |
| Admin (config) | `set_config`, `import_config_map`, `reset_config_to_defaults`, `set_max_outage_duration` |
| Admin (pause) | `pause`, `unpause` |
| Admin (history) | `prune_history`, `prune_history_by_age`, `prune_history_queue`, `set_retention_limit` |
| Admin (operator management) | `set_operator`, `revoke_operator`, `propose_operator`, `cancel_operator_proposal` |
| Admin (admin role) | `propose_admin`, `cancel_admin_proposal`, `renounce_admin` |
| Admin (other) | `migrate`, `set_migration_key`, `verify_admin_auth` |
| Operator | `calculate_sla`, `batch_calculate`, `renounce_operator` |
| Proposed admin | `accept_admin` |
| Proposed operator | `accept_operator` |

`get_*`, `list_configs`, `export_config_map`, `is_paused`, `calculate_sla_view`,
`batch_calculate_view` and `simulate_sla` are reads that need no role.

Pause blocks `calculate_sla` and `batch_calculate`. Admin methods keep working
while paused.

`renounce_admin` is irreversible: every admin method stays locked afterwards.
Admin and operator proposals expire after 7 days.
