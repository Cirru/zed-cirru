; DIAGNOSTIC: This should make all tokens keywords (purple/blue)
; and strings green. If you see NO color, the grammar isn't loading.

(comment_line) @comment
(string) @string
(string_content) @string
(escape_sequence) @string.escape
(operator) @operator
["(" ")"] @punctuation.bracket
(token) @keyword