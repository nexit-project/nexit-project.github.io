---
title: Architecture
description: How the parts of nexit are planned to fit together.
wrapperClassName: mdx-page
---

# Architecture

This is the planned design. None of it is built yet, and it can change.

<Layers />

## Kernel

The FreeBSD kernel, with its drivers, ZFS and jails. The nexit configuration includes `GENERIC` and changes only the name, so hardware support stays the same as in FreeBSD.

## Base system

The FreeBSD tools and libraries, installed and updated as packages.

## nexit

The thin layer that makes the system its own: the name, the boot menu, the defaults and, later, its own features. Everything here is kept as separate patches on top of FreeBSD.

## Programs

Software from FreeBSD ports and packages. `uname` still answers `FreeBSD`, because many ports check that name before they build.

## Read more

- [Source layout](/docs/source) shows the branches and files.
- [Build from source](/docs/build) lists the planned commands.
