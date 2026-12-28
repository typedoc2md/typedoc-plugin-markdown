/**
 * Module <b>raw</b> {1}
 *
 * @categoryDescription Category name <b>raw</b> {1}
 * Category <b>raw</b> {1}
 *
 * @module
 */

/**
 * Summary <b>raw</b> {1} and `<code>`
 *
 * @returns Returns <b>raw</b> {1}
 *
 * @category Category name <b>raw</b> {1}
 */
export function functionWithReturns(): string {
  return '';
}

/**
 * Interface <b>raw</b> {1}
 */
export interface InterfaceWithDefault {
  /**
   * Property <b>raw</b> {1}
   *
   * @defaultValue Default <b>raw</b> {1} `code`
   */
  prop: string;

  /**
   * Backtick fence
   *
   * ```md
   * a ` <b>{backtick}</b> ` b
   * ```
   */
  backtickFence: string;
}

export type UnionWithComments =
  /** Union A <b>raw</b> {1} */
  | { a: string }
  /** Union B <b>raw</b> {1} */
  | { b: string };
