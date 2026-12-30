import { backTicks } from '@plugin/libs/markdown/index.js';
import { MarkdownThemeContext } from '@plugin/theme/index.js';
import { ReflectionKind, SignatureReflection, SomeType } from 'typedoc';

export function functionType(
  this: MarkdownThemeContext,
  model: SignatureReflection[],
  options?: {
    forceParameterType?: boolean;
    typeSeparator?: string;
    forceCollapse?: boolean;
  },
): string {
  const shouldFormat = this.options.getValue('useCodeBlocks');
  const typeSeparator = options?.typeSeparator || ' => ';
  const typeOptions = { forceCollapse: options?.forceCollapse };
  const functions = model.map((fn) => {
    const constructorKeyword =
      fn.kind === ReflectionKind.ConstructorSignature
        ? `${fn.flags?.isAbstract ? 'abstract ' : ''}new `
        : '';
    const typeParams = fn.typeParameters
      ? `${this.helpers.getAngleBracket('<')}${this.helpers.getTypeParameters(fn.typeParameters)}${this.helpers.getAngleBracket('>')}`
      : '';
    const showParameterType =
      options?.forceParameterType || this.options.getValue('expandParameters');

    const params = fn.parameters
      ? fn.parameters.map((param) => {
          const paramType = this.partials.someType(
            param.type as SomeType,
            typeOptions,
          );
          const optional =
            param.flags?.isOptional || param.defaultValue ? '?' : '';
          const paramItem = [
            `${param.flags?.isRest ? '...' : ''}${backTicks(`${param.name}${optional}`)}`,
          ];
          if (showParameterType) {
            paramItem.push(paramType);
          }
          return paramItem.join(': ');
        })
      : [];
    const returns = this.partials.someType(fn.type as SomeType, typeOptions);
    return (
      `${shouldFormat && model.length > 1 ? '  ' : ''}${constructorKeyword}` +
      typeParams +
      `(${params.join(', ')})${typeSeparator}${returns}`
    );
  });
  const join = shouldFormat ? ';\n' : '; ';
  return functions.join(join);
}
