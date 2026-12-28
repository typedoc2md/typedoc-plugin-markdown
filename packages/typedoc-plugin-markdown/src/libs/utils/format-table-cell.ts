/**
 * - Replaces code blocks with inline code
 * - Replace new lines with spaces
 * - Replaces multiple spaces with single spaces
 * - Escapes pipes not already escaped, which would otherwise end the cell.
 *   GFM splits rows before parsing code spans, so this applies inside code
 *   spans too; renderers drop the backslash and show a plain `|`.
 */
export function formatTableCell(str: string) {
  return str
    .replace(
      /^((?:[ \t]|>|[-*+][ \t]|\d+[.)][ \t])*)(`{3,}(?=[^`\n]*$)|~{3,})[^\n]*\n([\s\S]*?)^[ \t>]*\2[`~]*[ \t\r]*$/gm,
      (match, prefix, fence, content) => `${prefix}${inlineCode(content)}`,
    )
    .replace(
      /\\[\s\S]|(`+)(?!`)([\s\S]*?)(?<!`)\1(?!`)/g,
      (match, delimiter, content) =>
        delimiter?.length >= 3
          ? inlineCode(content.replace(/^\w+\s/, ''))
          : match,
    )
    .replace(/\r?\n/g, ' ')
    .replace(/ +/g, ' ')
    .replace(/(?<!\\)\|/g, '\\|')
    .trim();
}

function inlineCode(content: string) {
  const code = content.trim();
  if (!code) {
    return '';
  }
  if (!code.includes('`')) {
    return `\`${code}\``;
  }
  // Delimited by more backticks than any in the code, so none can end it.
  const longest = Math.max(...code.match(/`+/g)!.map((run) => run.length));
  const delimiter = '`'.repeat(longest + 1);
  return `${delimiter} ${code} ${delimiter}`;
}
