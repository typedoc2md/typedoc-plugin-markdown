import { backTicks } from '@plugin/libs/markdown/index.js';
import { MarkdownThemeContext } from '@plugin/theme/index.js';
import { applySanitizeComments } from '@plugin/theme/lib/index.js';
import { DeclarationReflection } from 'typedoc';

export function getPropertyDefaultValue(
  this: MarkdownThemeContext,
  model: DeclarationReflection,
) {
  const defaultValueTag = model.comment?.blockTags?.find(
    (tag) => tag.tag === '@defaultValue',
  );
  if (defaultValueTag) {
    return applySanitizeComments(
      this,
      defaultValueTag.content.map((content) => content.text).join(''),
    );
  }
  return model.defaultValue && model.defaultValue !== '...'
    ? backTicks(model.defaultValue)
    : null;
}
