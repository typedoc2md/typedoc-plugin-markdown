import { MarkdownThemeContext } from '@plugin/theme/index.js';
import { CommentDisplayPart } from 'typedoc';
import { applySanitizeComments } from './apply-sanitize-comments.js';

/**
 * Renders comment text that is not output by the `comment` partial.
 *
 * `getCommentParts` does not sanitize, as it also renders readmes and documents.
 */
export function renderCommentParts(
  context: MarkdownThemeContext,
  parts: CommentDisplayPart[],
) {
  return applySanitizeComments(context, context.helpers.getCommentParts(parts));
}
