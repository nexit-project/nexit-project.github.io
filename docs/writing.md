---
sidebar_position: 7
title: Write documentation
---

Every page here is a Markdown file in the `docs/` folder. Add a file and it appears in the menu.

## Start a page

````md title="docs/my-page.md"
---
sidebar_position: 9
title: My page
---

Write here in **Markdown**.
````

## Code

Name the language after the backticks to get colors. You can add a title, line numbers and highlighted lines.

````md
```c title="hello.c" showLineNumbers {5}
#include <stdlib.h>

int main(void)
{
	exit(0);
}
```
````

It looks like this:

```c title="hello.c" showLineNumbers {5}
#include <stdlib.h>

int main(void)
{
	exit(0);
}
```

Use `diff` to show a change:

```diff title="sys/amd64/conf/NEXIT"
 include GENERIC
-ident   GENERIC
+ident   NEXIT
```

The site knows `bash`, `c`, `diff`, `ini`, `json`, `lua`, `makefile` and the common web languages. Add more in `docusaurus.config.js`, under `additionalLanguages`.

## Diagrams

Write a diagram as text with [Mermaid](https://mermaid.js.org) and the site draws it.

````md
```mermaid
flowchart LR
  A[Closed box] --> B{Door?}
  B -- yes --> C([exit 0])
  B -- no --> A
```
````

```mermaid
flowchart LR
  A[Closed box] --> B{Door?}
  B -- yes --> C([exit 0])
  B -- no --> A
```

## Notes

```md
:::note
Something useful to know.
:::

:::warning
Something that can go wrong.
:::
```
