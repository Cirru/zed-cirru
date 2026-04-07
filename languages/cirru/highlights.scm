; Comments
(comment_line) @comment

; Strings (double-quoted)
(string) @string
(string_content) @string
(escape_sequence) @string.escape
(invalid_escape) @string.escape

; Operators: $ and ,
(operator) @operator

; Brackets
["(" ")"] @punctuation.bracket

; Tags: :keyword :tag-name
(tag) @string.special.symbol

; Numbers: 1, -2, 3.14
(number_literal) @number

; Pipe strings: |hello
(pipe_string) @string.special

; Method calls: .toString &str:split
(method_call) @function

; Keywords (special forms)
((token) @keyword
  (#match? @keyword "^(ns|def|defn|defmacro|defatom|defcomp|defstyle|fn|if|if-let|let|let-sugar|case-default|tag-match|quote|quasiquote|try|raise|assert|assert=|assert-not=|when|when-not|cond|and|or|do|loop|recur|macroexpand|macroexpand-all|reset!|swap!|add-watch|remove-watch|set!|import|export)$"))

; Booleans and nil
(boolean_literal) @constant.builtin
(nil_literal) @constant.builtin

; Special vars: *name*
((token) @variable.special
  (#match? @variable.special "^\\*.*\\*$"))

; Fallback: all other tokens
(token) @variable