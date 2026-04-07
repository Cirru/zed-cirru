module.exports = grammar({
  name: "cirru",

  extras: () => [/[ \t\r]+/],

  rules: {
    source_file: ($) => repeat(choice($.comment_line, $._form, $._newline)),

    _newline: () => /\n+/,

    _form: ($) =>
      choice(
        $.list,
        $.string,
        $.operator,
        $.tag,
        $.number_literal,
        $.pipe_string,
        $.method_call,
        $.boolean_literal,
        $.nil_literal,
        $.token,
      ),

    list: ($) => seq("(", repeat(choice($._form, $._newline)), ")"),

    comment_line: () => token(seq(choice(";;", ";"), /[^\n]*/)),

    operator: () => choice("$", ","),

    // :keyword or :tag-name
    tag: () => token(prec(2, /:[^\s()"$,;]*/)),

    // numeric literals: 1, -2, 3.14, +0.5
    number_literal: () => token(prec(2, /[-+]?[0-9]+(\.[0-9]+)?/)),

    // pipe-string: |hello world marker
    pipe_string: () => token(prec(2, /\|[^\s()"$,;]*/)),

    // method call: .toString, &str:split
    method_call: () => token(prec(2, /[.&][^\s()"$,;]+/)),

    // boolean literals
    boolean_literal: () => token(prec(3, choice("true", "false"))),

    // nil literal
    nil_literal: () => token(prec(3, "nil")),

    string: ($) =>
      seq(
        '"',
        repeat(choice($.string_content, $.escape_sequence, $.invalid_escape)),
        '"',
      ),

    string_content: () => token.immediate(/[^"\\\n]+/),

    escape_sequence: () =>
      token.immediate(seq("\\", choice('"', "'", "\\", "n", "t", "r"))),

    invalid_escape: () => token.immediate(seq("\\", /./)),

    // generic token (identifiers, keywords, symbols)
    token: () => token(/[^^\s()"$,;][^\s()"$,;]*/),
  },
});
