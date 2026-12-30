---
sidebar_position: 6
title: Packages
---

The plan is one tool, `pkg`, for both the system and the programs.

```mermaid
flowchart TD
  S[nexit source] --> B[Build server]
  P[FreeBSD ports] --> B
  B --> K{Signed?}
  K -- yes --> R[(nexit repository)]
  K -- no --> X[Rejected]
  R --> U([Your computer])
  style R stroke:#ffc35c,color:#ffc35c
```

## Planned repository file

Each computer needs one small file that says where the packages are and how to check them.

```json title="/usr/local/etc/pkg/repos/nexit.conf"
nexit: {
  url: "https://pkg.example.org/${ABI}/latest",
  signature_type: "fingerprints",
  fingerprints: "/usr/share/keys/nexit",
  enabled: yes
}
```

The address is a placeholder. There is no nexit repository yet.

## Everyday commands

These are ordinary `pkg` commands and work on FreeBSD today.

```bash
pkg update            # refresh the list of packages
pkg search firefox    # find a program
pkg install firefox   # install it
pkg upgrade           # update everything
```
