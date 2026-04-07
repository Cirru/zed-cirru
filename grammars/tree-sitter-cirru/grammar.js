module.exports = grammar({
  name: "cirru",

  extras: () => [/[ \t\r]+/],

  supertypes: ($) => [$._form],

  rules: {
    source_file: ($) => repeat(choice($.comment_line, $._form, $._newline)),

    _newline: () => /\n+/,

    _form: ($) => choice($.list, $.string, $.operator, $.token),

    list: ($) => seq("(", repeat(choice($._form, $._newline)), ")"),

    comment_line: () => token(seq(choice(";;", ";"), /[^\n]*/)),

    operator: () => choice("$", ","),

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

    token: () => token(/[^^\s()"$,;][^\s()"$,;]*/),
  },
});
