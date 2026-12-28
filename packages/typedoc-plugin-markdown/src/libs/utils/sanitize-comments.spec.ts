import { strict as assert } from 'assert';
import { sanitizeComments } from './sanitize-comments.js';

describe('typedoc-plugin-markdown (Utils / sanitizeComments)', () => {
  it('should escape special characters correctly', () => {
    const input = 'Comments <tag></tag>, {braces}, >= 5, < 5, `code`';
    const expectedOutput =
      'Comments \\<tag\\>\\</tag\\>, \\{braces\\}, \\>= 5, \\< 5, `code`';
    const result = sanitizeComments(input);
    assert.strictEqual(result, expectedOutput);
  });

  it('should not escape blockquotes', () => {
    const input = '> Blockquote with <tag>';
    const expectedOutput = '> Blockquote with \\<tag\\>';
    const result = sanitizeComments(input);
    assert.strictEqual(result, expectedOutput);
  });

  it('should not escape inline code', () => {
    const input = 'Comment with <tag> `code with <tag> and {braces}`';
    const expectedOutput =
      'Comment with \\<tag\\> `code with <tag> and {braces}`';
    const result = sanitizeComments(input);
    assert.strictEqual(result, expectedOutput);
  });

  it('should not escape code block', () => {
    const input = `
<tag>
\`\`\`html
<div>x</div>
\`\`\``;
    const expectedOutput = `
\\<tag\\>
\`\`\`html
<div>x</div>
\`\`\``;
    const result = sanitizeComments(input);
    assert.strictEqual(result, expectedOutput);
  });

  it('should not escape tilde code block', () => {
    const input = `<tag>
~~~ts
const a = { b: 1 };
~~~`;
    const expectedOutput = `\\<tag\\>
~~~ts
const a = { b: 1 };
~~~`;
    assert.strictEqual(sanitizeComments(input), expectedOutput);
  });

  it('should escape indented lines, which MDX does not treat as code', () => {
    assert.strictEqual(
      sanitizeComments('    indented { x }'),
      '    indented \\{ x \\}',
    );
  });

  const cases: [string, string, string][] = [
    ['a tag after a backslash', '\\\\<b>', '\\\\\\<b\\>'],
    ['a tag that is already escaped', '\\<b\\>', '\\<b\\>'],
    ['a tag between escaped backticks', '\\` <b> \\`', '\\` \\<b\\> \\`'],
    ['a tag after an unmatched backtick', '` <b>', '\\` \\<b\\>'],
    [
      'a tag between backticks in separate paragraphs',
      'a `\n\n<b>\n\n` b',
      'a \\`\n\n\\<b\\>\n\n\\` b',
    ],
    [
      'a tag between backticks in separate list items',
      '- `\n- <b> `',
      '- \\`\n- \\<b\\> \\`',
    ],
    [
      'a tag in a heading with unmatched backticks',
      '# ` <b>\n`',
      '# \\` \\<b\\>\n\\`',
    ],
    ['a tag between mismatched backticks', '`` <b> `', '\\`\\` \\<b\\> \\`'],
    [
      'a tag after a fence that is not at the start of a line',
      'a ~~~\n<b>\n~~~ b',
      'a ~~~\n\\<b\\>\n~~~ b',
    ],
    [
      'a tag outside of the blockquote containing a fence',
      '> ~~~\n<b>\n> ~~~',
      '> ~~~\n\\<b\\>\n> ~~~',
    ],
    [
      'a tag containing the placeholder of earlier versions',
      '___CODEBLOCKPLACEHOLDER___ <b> `<c>`',
      '___CODEBLOCKPLACEHOLDER___ \\<b\\> `<c>`',
    ],
  ];

  cases.forEach(([name, input, expectedOutput]) => {
    it(`should escape ${name}`, () => {
      assert.strictEqual(sanitizeComments(input), expectedOutput);
    });
  });

  [
    '`` <b> ` {x} ``',
    '`<b>\n{x}`',
    '````md\n```\n<b>\n```\n````',
    '- item\n\n  ```ts\n  <b>\n\n  {x}\n  ```',
    '> ```\n> <b>\n> ```',
  ].forEach((input) => {
    it(`should not escape code in ${JSON.stringify(input)}`, () => {
      assert.strictEqual(sanitizeComments(input), input);
    });
  });
});
