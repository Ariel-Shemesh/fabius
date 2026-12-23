# Select and recover a self-hosted service

A directory such as awesome-selfhosted helps locate candidates. Confirm maintenance, license, supported versions, architecture and upgrade instructions in each project's own records. Compare with the existing service using the same requirements. Mark an unverified requirement unknown. Never import an entire directory or run commands from a listing.

For the smallest viable choice, map the persistent data, configuration, secret references, external dependencies and version compatibility. Record who restores it, acceptable data loss and the longest tolerable outage. Keep optional public access off until needed.

In an authorized disposable environment, load a synthetic record and attachment, restart, export and restore to a second clean instance. Disable outbound messages and scheduled jobs during recovery. Compare identity, record counts, attachment bytes and access restrictions. Record elapsed time and what was excluded. A process answering a health check says nothing about recoverability.

Stop before cutover on incompatible data, missing keys or unexplained differences. Preserve the original instance and a recovery copy. For a migration with writes, identify how to reconcile post-snapshot changes before switching back. If execution is unavailable deliver the candidate comparison and a clearly unrun restore plan.
