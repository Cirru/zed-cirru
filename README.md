# Zed Cirru

Cirru language support for Zed.

This first implementation focuses on syntax highlighting and bracket matching.
It maps the lexical categories from `parser.rs` into a lightweight Tree-sitter
grammar that highlights:

- line comments starting with `;` or `;;`
- string literals and escape sequences
- special Cirru operators `$` and `,`
- parentheses
- common keyword, boolean, number, and keyword-like token patterns

## Local Development

1. Generate the parser in `grammars/tree-sitter-cirru/`.
2. Install this repository as a Zed dev extension.
3. Open a `.cirru` file and confirm highlighting.

The grammar is currently loaded from a local `file://` URL in `extension.toml` so
it can be tested immediately on this machine. Before publishing, switch that to
the real Git repository URL and a fixed commit hash.

## Current Limitations

- This grammar is intentionally lexical-first. It does not yet model Cirru's
  indentation tree like `parser.rs` does.
- Highlighting is already useful, but structural features such as indentation,
  outline, and exact top-level form detection still need a second iteration.
- Once the basic grammar settles, the next step is likely an external scanner
  for indentation-sensitive parsing.
