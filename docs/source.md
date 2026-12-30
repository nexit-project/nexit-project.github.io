---
sidebar_position: 4
title: Source layout
---

This is the planned layout. The code will live in `nexit-src`, a fork of the FreeBSD source tree.

| Branch | What it holds |
| --- | --- |
| `stable/15` | An untouched copy of the FreeBSD branch |
| `nexit/main` | nexit development |

```mermaid
%%{init: {"gitGraph": {"mainBranchName": "stable/15"}}}%%
gitGraph
  commit id: "FreeBSD"
  branch nexit/main
  commit id: "name"
  commit id: "boot menu"
  checkout stable/15
  commit id: "FreeBSD fix"
  checkout nexit/main
  merge stable/15
  commit id: "defaults"
```

The grey line is FreeBSD. The amber line is nexit, which takes in the FreeBSD changes at every merge.

## Where the nexit name goes

| File | What it controls |
| --- | --- |
| `libexec/rc/rc.d/os-release` | The name and ID that programs read |
| `stand/lua/` | The logo and text in the boot menu |
| `sys/amd64/conf/NEXIT` | The kernel configuration |

## Bring in FreeBSD changes

```bash
git switch stable/15
git pull --ff-only upstream stable/15
git switch nexit/main
git merge stable/15
```

Merge often. Small merges are easier to read and easier to undo.
