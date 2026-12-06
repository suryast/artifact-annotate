---
type: regex
target:
  source: file
  path: index.html
pattern: "artifact-annotate \\d+\\.\\d+\\.\\d+: select text to answer it in place"
match: contains
---
The saved page must hold the annotation snippet.
