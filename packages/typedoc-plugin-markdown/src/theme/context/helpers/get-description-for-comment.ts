import { MarkdownThemeContext } from '@plugin/theme/index.js';
import { applySanitizeComments } from '@plugin/theme/lib/index.js';
import { Comment } from 'typedoc';

export function getDescriptionForComment(
  this: MarkdownThemeContext,
  comment: Comment,
): string | null {
  if (comment?.summary?.length) {
    const description = this.helpers
      .getCommentParts(comment.summary)
      ?.split(/(\r?\n){2}/)[0]
      .replace(/\r?\n/g, ' ');
    // Sanitized last, as shortening the text can cut a code block in half.
    return applySanitizeComments(this, description);
  }
  return null;
}
