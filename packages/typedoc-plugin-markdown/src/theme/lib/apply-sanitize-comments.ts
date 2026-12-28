import { sanitizeComments } from '@plugin/libs/utils/index.js';
import { MarkdownThemeContext } from '@plugin/theme/index.js';

/**
 * Applies the `sanitizeComments` option to text taken from comments that is not
 * output by the `comment` partial, including `@group` and `@category` names.
 */
export function applySanitizeComments(
  context: MarkdownThemeContext,
  text: string,
) {
  return context.options.getValue('sanitizeComments')
    ? sanitizeComments(text)
    : text;
}
