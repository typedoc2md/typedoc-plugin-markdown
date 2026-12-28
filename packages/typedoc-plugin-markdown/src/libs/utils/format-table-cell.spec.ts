import { strict as assert } from 'assert';
import { formatTableCell } from './format-table-cell.js';

describe('typedoc-plugin-markdown (Utils / formatTableCell)', () => {
  it('should correctly format the cell content', () => {
    const input = `
      This is a test
      \`\`\`ts
      const x = 10;
      \`\`\`
      with multiple   spaces.
    `;
    const expectedOutput =
      'This is a test `const x = 10;` with multiple spaces.';
    assert.strictEqual(formatTableCell(input), expectedOutput);
  });

  it('should escape pipes for the table, including inside code spans', () => {
    const input = `Union of a | b.
      \`\`\`ts
      const c = a || b;
      \`\`\``;
    const expectedOutput = 'Union of a \\| b. `const c = a \\|\\| b;`';
    assert.strictEqual(formatTableCell(input), expectedOutput);
  });

  it('should not escape pipes that are already escaped', () => {
    assert.strictEqual(formatTableCell('`a` \\| `b`'), '`a` \\| `b`');
  });

  it('should convert tilde code blocks', () => {
    assert.strictEqual(formatTableCell('~~~ts\n<b>\n~~~'), '`<b>`');
  });

  it('should keep code containing backticks as code', () => {
    assert.strictEqual(
      formatTableCell('```ts\na ` <b> ` b\n```'),
      '`` a ` <b> ` b ``',
    );
  });

  it('should keep code with longer delimiters as code', () => {
    assert.strictEqual(
      formatTableCell('````md\n```\n<b>\n```\n````'),
      '```` ``` <b> ``` ````',
    );
  });

  it('should not convert fences inside inline code', () => {
    assert.strictEqual(formatTableCell('`a ~~~ b ~~~`'), '`a ~~~ b ~~~`');
  });
});
