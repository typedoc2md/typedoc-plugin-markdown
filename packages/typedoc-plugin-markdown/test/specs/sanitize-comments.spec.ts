import { strict as assert } from 'assert';
import * as fs from 'fs';
import * as path from 'path';
import { getOutDir } from '../helpers.js';

// Asserted directly rather than with snapshots, so that a leak cannot be
// accepted by regenerating them.
describe(`typedoc-plugin-markdown (Integration / Sanitize comments)`, () => {
  const read = (optionDir: string) => {
    const dir = path.join(
      getOutDir(),
      'md',
      'sanitize-comments',
      'members',
      optionDir,
    );
    return fs
      .readdirSync(dir, { recursive: true })
      .map(String)
      .filter((file) => file.endsWith('.md'))
      .map((file) => fs.readFileSync(path.join(dir, file)).toString())
      .join('\n');
  };

  ['opts-1', 'opts-2', 'opts-3'].forEach((optionDir) => {
    it(`should not output raw comments (${optionDir})`, () => {
      const output = read(optionDir);
      [
        'Module',
        'Group',
        'Group name',
        'Category',
        'Category name',
        'Summary',
        'Returns',
        'Property',
        'Default',
        'Union A',
        'Union B',
      ].forEach((label) => {
        assert.ok(
          output.includes(`${label} \\<b\\>raw\\</b\\> \\{1\\}`),
          `${label} is escaped`,
        );
      });
      // Code is not escaped, so it is removed before looking for raw tags.
      const withoutCode = output
        .replace(/^```[\s\S]*?^```$/gm, '')
        .replace(/(`+)(?!`).*?(?<!`)\1(?!`)/g, '');
      assert.doesNotMatch(withoutCode, /(?<!\\)<\/?b>/);
    });
  });

  it('should escape descriptions in the index table', () => {
    const output = read('opts-2');
    assert.ok(
      output.includes('| Summary \\<b\\>raw\\</b\\> \\{1\\} and `<code>` |'),
    );
    assert.ok(output.includes('| Interface \\<b\\>raw\\</b\\> \\{1\\} |'));
  });

  it('should keep code blocks as code inside table cells', () => {
    const output = read('opts-2');
    assert.ok(
      output.includes('| Backtick fence `` a ` <b>{backtick}</b> ` b `` |'),
    );
  });
});
