---
sidebar_position: 3
title: Build from source
---

:::note Planned steps
These steps build plain FreeBSD with a nexit kernel name. There is no nexit code yet.
:::

You need a FreeBSD machine or virtual machine. A full build takes a lot of disk space and can run for hours on a small machine.

```mermaid
flowchart LR
  A[FreeBSD source] --> B[nexit branch]
  B --> C[buildworld]
  B --> D[buildkernel]
  C --> E[Packages]
  D --> E
  E --> F([Image])
  style B stroke:#ffc35c,color:#ffc35c
```

The package and image steps come later in the plan. The steps below stop after the kernel.

## Get the source

nexit starts from the FreeBSD `stable/15` branch.

```bash
git clone -o upstream -b stable/15 https://git.FreeBSD.org/src.git nexit-src
cd nexit-src
git switch -c nexit/main
```

## Add a kernel configuration

This includes everything in `GENERIC` and changes only the name.

```text title="sys/amd64/conf/NEXIT"
include GENERIC
ident   NEXIT
```

## Build

```bash
make -j$(sysctl -n hw.ncpu) buildworld buildkernel KERNCONF=NEXIT
```

:::warning Keep the system name
Do not change `TYPE="FreeBSD"` in `sys/conf/newvers.sh`. It sets the output of `uname -s`, and many ports stop building when it is anything else. Put the nexit name in `os-release` instead.
:::
