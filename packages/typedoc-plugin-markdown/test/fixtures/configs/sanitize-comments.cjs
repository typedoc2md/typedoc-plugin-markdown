// @ts-check

const baseOptions = require('../typedoc.cjs');

/** @type {import('typedoc').TypeDocOptions} */
module.exports = {
  ...baseOptions,
  entryPoints: [
    '../src/sanitize-comments/index.ts',
    '../src/sanitize-comments/groups.ts',
  ],
  plugin: ['../../../dist/index.js'],
  readme: 'none',
  logLevel: 'None',
  sanitizeComments: true,
  outputs: [
    {
      name: 'markdown',
      path: '../out/md/sanitize-comments/members/opts-1',
      options: {
        indexFormat: 'list',
      },
    },
    {
      name: 'markdown',
      path: '../out/md/sanitize-comments/members/opts-2',
      options: {
        indexFormat: 'table',
        interfacePropertiesFormat: 'table',
      },
    },
    {
      name: 'markdown',
      path: '../out/md/sanitize-comments/members/opts-3',
      options: {
        router: 'module',
        indexFormat: 'htmlTable',
        interfacePropertiesFormat: 'htmlTable',
      },
    },
  ],
};
