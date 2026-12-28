/**
 * Escapes `<`, `>`, `{` and `}` in markdown, leaving code untouched.
 *
 * Code is recognised following the CommonMark rules, as anything mistaken for
 * code here would be output unescaped.
 */
export function sanitizeComments(str: string) {
  const lines = str.split('\n');
  const output: string[] = [];
  let text: string[] = [];

  const flushText = () => {
    if (text.length) {
      output.push(sanitizeText(text.join('\n')));
      text = [];
    }
  };

  for (let i = 0; i < lines.length; i++) {
    const end = getFenceEnd(lines, i);
    if (end === -1) {
      // Inline code cannot continue onto the next line from a heading, an
      // unclosed fence or the start of an indented code block.
      const isIsolated =
        /^(?:[ \t]|>|[-*+][ \t]|\d+[.)][ \t])*(?:#|`{3}|~{3})/.test(lines[i]) ||
        (/^(?: {4}|\t)/.test(lines[i]) && !lines[i - 1]?.trim());
      if (isIsolated) {
        flushText();
      }
      text.push(lines[i]);
      if (isIsolated) {
        flushText();
      }
    } else {
      flushText();
      output.push(...lines.slice(i, end + 1));
      i = end;
    }
  }
  flushText();

  return output.join('\n');
}

/**
 * Returns the index of the line closing the code fence opened at `start`, or
 * -1 if there is no fence there. Indented lines are not treated as code: MDX
 * has no indented code blocks, so braces there must still be escaped.
 */
function getFenceEnd(lines: string[], start: number) {
  const open = lines[start].match(
    /^((?:[ \t]|>|[-*+][ \t]|\d+[.)][ \t])*)(`{3,}(?=[^`]*$)|~{3,})/,
  );
  if (!open) {
    return -1;
  }
  const [, prefix, fence] = open;
  const close = new RegExp(`^[ \\t>]*${fence}${fence[0]}*\\s*$`);

  // A line outside of the containing blockquote or list item ends the fence.
  let isInside: RegExp | undefined;
  if (prefix.includes('>')) {
    isInside = /^[ \t]*>/;
  } else if (prefix) {
    isInside = /^(\s|$)/;
  }

  for (let i = start + 1; i < lines.length; i++) {
    if (isInside && !isInside.test(lines[i])) {
      return -1;
    }
    if (close.test(lines[i])) {
      return i;
    }
  }
  return -1;
}

function sanitizeText(str: string) {
  // In order: existing escapes, inline code (which cannot continue into another
  // block), unmatched backticks, and the characters to escape.
  const tokens =
    /\\[\s\S]|(`+)(?!`)(?:[^\n]|\n(?!\s*$|[ \t]*(?:[-+*#>=<~|]|`{3}|\d+[.)])))*?(?<!`)\1(?!`)|`+|[<>{}]/gm;

  return str.replace(tokens, (match, codeDelimiter, offset: number) => {
    if (match.startsWith('\\') || codeDelimiter) {
      return match;
    }
    // Escaped so that they cannot pair up with the backticks of actual code.
    if (match.startsWith('`')) {
      return match.replace(/`/g, '\\`');
    }
    // A > at the start of a line is a blockquote.
    if (match === '>' && (offset === 0 || str[offset - 1] === '\n')) {
      return match;
    }
    return `\\${match}`;
  });
}
