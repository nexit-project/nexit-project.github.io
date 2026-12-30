---
sidebar_position: 5
title: How it boots
---

nexit will start the same way FreeBSD does. The only planned differences are the name, the logo and the menu.

```mermaid
sequenceDiagram
  participant F as Firmware (UEFI)
  participant L as loader.efi
  participant K as Kernel
  participant I as init
  F->>L: Start the loader
  Note over L: The nexit logo and menu appear here
  L->>K: Load the kernel and modules
  K->>K: Find devices, mount the root filesystem
  K->>I: Start the first process
  I->>I: Run /etc/rc and start services
  I-->>F: Login prompt is ready
```

:::warning Draft code
The examples below show the direction. They have not been tested yet.
:::

## Boot menu

The loader reads its settings from one file. Two lines choose the logo and the name:

```ini title="/boot/loader.conf"
autoboot_delay="5"
# highlight-start
loader_logo="nexit"
loader_brand="nexit"
# highlight-end
```

The logo itself is a small Lua file. The loader looks for it by name.

```lua title="stand/lua/gfx-nexit.lua" showLineNumbers
return {
	logo = {
		"    _______    ",
		"   /      /\\   ",
		"  /______/  \\  ",
		"  |  _   \\  /  ",
		"  | | |  |\\/   ",
		"  |_| |__|     ",
	},
	shift = {x = 2, y = 4},
}
```

## System name

Programs read the name from `os-release`. `ID_LIKE` tells them to treat nexit like FreeBSD.

```ini title="/etc/os-release"
NAME=nexit
ID=nexit
ID_LIKE=freebsd
PRETTY_NAME="nexit"
```
