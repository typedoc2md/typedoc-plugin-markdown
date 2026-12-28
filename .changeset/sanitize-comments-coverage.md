---
'typedoc-plugin-markdown': patch
---

- Apply `sanitizeComments` to descriptions in the index when `indexFormat` is `table` - thanks @zachariah-mithani.
- Apply `sanitizeComments` to all other comments, including `@returns`, union members, and the names and descriptions of groups and categories. Tags next to backslashes or unmatched backticks are now escaped too.
- Render `~~~` code blocks, and code blocks containing backticks, as inline code inside table cells.
