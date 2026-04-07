(comment_line) @comment

(string) @string
(escape_sequence) @string.escape
(invalid_escape) @string.escape

(operator) @operator

[
  "("
  ")"
] @punctuation.bracket

((token) @keyword
  (#match? @keyword "^(ns|def|defn|defmacro|defatom|defcomp|defstyle|fn|if|if-let|let|let-sugar|case-default|tag-match|quote|quasiquote|try|raise|assert|assert=|assert-not=|when|when-not|cond|and|or|do|loop|recur|macroexpand|macroexpand-all|reset!|swap!|add-watch|remove-watch|set!|import|export)$"))

((token) @boolean
  (#match? @boolean "^(true|false)$"))

((token) @constant.builtin
  (#match? @constant.builtin "^(nil)$"))

((token) @number
  (#match? @number "^[-+]?[0-9]+(\\.[0-9]+)?$"))

((token) @string.special.symbol
  (#match? @string.special.symbol "^:"))

((token) @string
  (#match? @string "^\\|"))

((token) @variable.special
  (#match? @variable.special "^\\*.*\\*$"))

((token) @function
  (#match? @function "^[.&][^\\s()\"$,;]+$"))

(token) @variable