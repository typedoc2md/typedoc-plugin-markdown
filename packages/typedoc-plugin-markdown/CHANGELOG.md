# Changelog

## 4.14.3

### Patch Changes

- Mark parameters with default values as optional in function types ([#962](https://github.com/typedoc2md/typedoc-plugin-markdown/issues/962)).
- Include type parameter constraints and defaults in function types when `expandParameters` is set ([#962](https://github.com/typedoc2md/typedoc-plugin-markdown/issues/962)).

## 4.14.2 (2026-12-28)

### Patch Changes

- Apply `sanitizeComments` to descriptions in the index when `indexFormat` is `table` - thanks @zachariah-mithani.
- Apply `sanitizeComments` to all other comments, including `@returns`, union members, and the names and descriptions of groups and categories. Tags next to backslashes or unmatched backticks are now escaped too.
- In `table` layouts, convert `~~~` code blocks, and code blocks containing backticks, to inline code correctly.

## 4.14.1 (2026-10-19)

### Patch Changes

- Render constructor types with their `new` and `abstract` keywords instead of as function types ([#940](https://github.com/typedoc2md/typedoc-plugin-markdown/issues/940)).
- Parenthesise function, constructor, union and conditional types inside intersections, so `A & (() => void)` is no longer rendered as `A & () => void` ([#940](https://github.com/typedoc2md/typedoc-plugin-markdown/issues/940)).
- With `useCodeBlocks`, mark optional members with `?` instead of an `optional` keyword, which is not valid TypeScript.
- With `useCodeBlocks`, quote property and method names that are not identifiers, so `"prop.with.dot": string` is no longer rendered as `prop.with.dot: string`.
- With `useCodeBlocks`, render "Overrides", "Implementation of" and "Inherited from" references to external members as inline code instead of code blocks, on one line.

## 4.14.0 (2026-10-13)

### Minor Changes

This release is a sweep of rendering fixes checked against TypeDoc's own output. Most of them change the generated markdown, so expect diffs when docs are regenerated. No option or public type changes.

- Render methods inside object types with their call signatures, every overload and their comments, instead of only the first overload's return type. This applies to expanded objects (`expandObjects`), properties tables, parameter tables and lists, and type declaration tables, where nested methods also keep their path prefix (`inner.fn()`) ([#908](https://github.com/typedoc2md/typedoc-plugin-markdown/issues/908)).
- Render anchors for type parameters, including those of methods, so links to them resolve. They are slugged from the type parameter's name, prefixed with `type-parameter-` when `parametersFormat` is a table so they no longer shift member anchors, and omitted when `parametersFormat` is `none` ([#909](https://github.com/typedoc2md/typedoc-plugin-markdown/issues/909)).
- Fire the `page.begin`, `page.end`, `content.begin` and `content.end` hooks on the readme page and on document pages, which previously fired no hooks, so content injected through them (such as front matter) now appears there too. The `index.page.begin` and `index.page.end` hooks still fire on the project page as before.
- Change the structure of several page sections: named tuple members are rendered with their names and optional markers (`[first: string, second?: number]`); each parent under "Extends" is its own item instead of being joined with `.`; the object members of an intersection sit under a single "Type Declaration" heading after the type parameters; and each document group lists only its own documents.
- Remove `#`, `?` and `\` from generated file names, so links to pages such as a document titled `FAQ: What's new? #1` resolve, and keep names made only of underscores, so `export function _()` is written to `functions/_.md` instead of an empty file name.

### Patch Changes

- Apply `anchorPrefix` to links that point to another page, and only once with the `kind-dir` and `structure-dir` routers, and link constructors to their localised heading (e.g. `#konstruktor`) when `lang` is not English.
- Keep literal values verbatim in code blocks (`useCodeBlocks`) and escape backslashes in text outside code, so `'[a](b)'`, `'&lt;b&gt;'` and `'C:\\temp'` display as written instead of as `"a"`, `"<b>"` and `C:\temp`.
- List a class under every hierarchy root it extends or implements on the hierarchy summary page, instead of only the first.
- Encode relative media links, so a linked file with spaces in its name still resolves.
- Match `entryModule` against modules only, so a function or class sharing the module's name keeps its page, find the entry module when project documents are present, and write the readme page once with the core routers and `mergeReadme` instead of a second page at the same URL.
- Render the return type of a signature when it is an array or intersection of documented object types or an `@expand` type, instead of an empty "Returns" section, and render parameters and return types that reference an `@expand` type as the type instead of listing union members separately.
- Wrap function, intersection, conditional and type operator types in parentheses when they are array elements or optional tuple elements, e.g. `(() => void)[]` instead of `() => void[]`.
- Strike through deprecated nested members in properties and type declaration tables, as list format already does.
- Mark a parameter as optional (`a?`) in tables when it has a default value, as the signature title and list format already do, and only by its own flag for members of an object parameter instead of every row after the first optional one. Show the default value of a union-typed parameter and the type of an object parameter with no members to list (such as an index signature alone) in list format, and show an elided property default as `...` in properties tables instead of `undefined`.
- Keep pages inside the output directory when a module or document name contains parent directory segments.
- Escape `|` in table cells (including inside code spans, as GFM tables require) so it no longer splits a row into extra columns. The rendered text still shows a plain `|`.
- Show every modifier of a property (e.g. `protected static readonly`), not only the first one found.

## 4.13.1 (2026-09-18)

### Patch Changes

- Load plugin translations for the `merge` entry point strategy ([#900](https://github.com/typedoc2md/typedoc-plugin-markdown/issues/900)).
- Translate the `@example` heading in `de`, `fr` and `ko` ([#900](https://github.com/typedoc2md/typedoc-plugin-markdown/issues/900)).
- Fix truncated option descriptions in the published JSON schema and type declarations.
- Fixed broken links on Windows when using `excludeScopesInPaths` ([#903](https://github.com/typedoc2md/typedoc-plugin-markdown/issues/903)).

## 4.13.0 (2026-08-25)

### Minor Changes

- add a parametersFormat: "none" option to completely drop the parameter list/table and its heading ([#876](https://github.com/typedoc2md/typedoc-plugin-markdown/issues/876)) - thanks @Jym77.
- expand type parameters in signatures when expandParameters is set ([#875](https://github.com/typedoc2md/typedoc-plugin-markdown/issues/875)) - thanks @Jym77.

### Patch Changes

- fix signature parameters ([#874](https://github.com/typedoc2md/typedoc-plugin-markdown/issues/874)) - thanks @Jym77.
- Symbol links without a declaration reference now print a warning and render as plain text instead of attempting to resolve to the nearest link ([#870](https://github.com/typedoc2md/typedoc-plugin-markdown/issues/870)).
- `formatWithPrettier` now resolves Prettier config against the file being written and reads `.editorconfig`, so path-specific settings are honoured ([#881](https://github.com/typedoc2md/typedoc-plugin-markdown/issues/881)).

## 4.12.0 (2026-06-02)

### Minor Changes

- Support JSDoc-style `<caption>` labels for `@example` tags ([#861](https://github.com/typedoc2md/typedoc-plugin-markdown/issues/861)).
- Add Markdown theme translations for the `fr` locale.

### Patch Changes

- Fixed duplicate sidebar groups when `navigation.includeCategories=true` and `navigation.includeGroups=false` ([#866](https://github.com/typedoc2md/typedoc-plugin-markdown/issues/866)).

## 4.11.0 (2026-03-18)

### Minor Changes

- Improved rendering of union types when documented type details are present ([#857](https://github.com/typedoc2md/typedoc-plugin-markdown/issues/857)).
- Improved rendering of union types used in parameter declarations.
- When a function returns another function, full documentation for the returned function is now only shown when meaningful comments are present, aligning with the default theme.
- Index signature declarations are now rendered as blockquotes for improved consistency.

### Patch Changes

- Added locale translations for grouped `@example` headings ([#858](https://github.com/typedoc2md/typedoc-plugin-markdown/issues/858)).
- Function-typed properties are now rendered without parentheses in headings. This avoids implying that the member is a method and more accurately reflects that it is a property whose type is a function.
- Optional properties are now indicated with ? in the property name, making the optionality explicit.
- All pipe characters (`|`) in union type output are now escaped.

## 4.10.0 (2026-02-06)

### Minor Changes

- A JSON schema to be consumed by typedoc.json is now published to the package root.
- Mark parameters with default values as optional, matching the default TypeDoc theme.

### Patch Changes

- Fixed markdownlint errors related to empty table cells and invalid link fragments.
- Anchors inside table cells (when property formats equal "table") are now namespaced by reflection kind (for example property-foo) to prevent collisions with Markdown heading slugs and ensure stable in-page links ([#856](https://github.com/typedoc2md/typedoc-plugin-markdown/issues/856)).
- Resolve "does not have an anchor but one was requested" warnings in verbose log mode ([#850](https://github.com/typedoc2md/typedoc-plugin-markdown/issues/850)).
- Guard against undefined types causing errors in complex types in tables (thanks @ilyabo).

## 4.9.0 (2025-09-19)

### Minor Changes

- Exposed new option `navigationJson` that can be used to write navigation structure as JSON to disk.

### Patch Changes

- Remove type params from inline reflection titles when router=module to resolve anchoring issues ([#843](https://github.com/typedoc2md/typedoc-plugin-markdown/issues/843)).

## 4.8.1 (2025-08-12)

### Patch Changes

- Correctly handle empty markdown links ([#836](https://github.com/typedoc2md/typedoc-plugin-markdown/issues/836)).

## 4.8.0 (2025-07-29)

### Minor Changes

- Exposed additional placeholders in `pageTitleTemplates` and adjusted default templates ([#831](https://github.com/typedoc2md/typedoc-plugin-markdown/issues/831)).
- Tweaked the format of abstract class page titles to include the translated abstract keyword (e.g., "Abstract Class: MyClass") for improved readability.
- Added `strikeDeprecatedPageTitles` option.

### Patch Changes

- Fix incorrect link fragments ([#832](https://github.com/typedoc2md/typedoc-plugin-markdown/issues/832)).

## 4.7.1 (2025-07-19)

### Patch Changes

- Escape square brackets in index signature types ([#829](https://github.com/typedoc2md/typedoc-plugin-markdown/issues/829)).
- Fix missing segments in declaration titles that contain periods.

## 4.7.0 (2025-06-19)

### Minor Changes

- Added `useCustomAnchors` and `customAnchorsFormat` options - thanks @ocavue.

### Patch Changes

- Fix incorrect overload function comments ([#827](https://github.com/typedoc2md/typedoc-plugin-markdown/issues/827)).

## 4.6.4 (2025-06-01)

### Patch Changes

- Added theme translations for "de" locale.
- Fix navigation items without group or categories (`@group/@category=none`) ([#815](https://github.com/typedoc2md/typedoc-plugin-markdown/issues/815)).
- Correctly handle sidebar groups for packages with merged modules.

## 4.6.3 (2025-04-23)

### Patch Changes

- Correctly handle group title in pageTitleTemplates callback ([#807](https://github.com/typedoc2md/typedoc-plugin-markdown/issues/807)).
- Format of optional type and getter/setter ([#804](https://github.com/typedoc2md/typedoc-plugin-markdown/issues/804)) - thanks @normanzb.

## 4.6.2 (2025-04-09)

### Patch Changes

- Expose full declaration for returned union types ([#799](https://github.com/typedoc2md/typedoc-plugin-markdown/issues/799)).
- Move isOptional flag inside backTicks ([#797](https://github.com/typedoc2md/typedoc-plugin-markdown/issues/797)) - thanks @LekoArts.
- Added support for TypeDoc's v0.28.2 features `@group none`, `@category none` and `@disableGroups`.

## 4.6.1 (2025-04-02)

### Patch Changes

- Correctly render html table when interfacePropertiesFormat=htmlTable ([#794](https://github.com/typedoc2md/typedoc-plugin-markdown/issues/794)).
- Correctly handle overloaded function display in list and table views ([#793](https://github.com/typedoc2md/typedoc-plugin-markdown/issues/793)).
- Expose comments and signatures to index signature members.
- Wrap default values in back ticks on table views to be consistent with list views.
- Append semi colons to signature in code blocks.

## 4.6.0 (2025-03-23)

This release continues the effort to further align to TypeDoc’s default theme, with improvements that make the plugin more consistent and predictable.

### Architectural Changes

- Introduced support for TypeDoc core routers. This allows output files to be generated in the same structure as the default HTML theme, while still using the plugin’s Markdown theme.
- Exported routers to the public API, enabling customization by other plugins.

### Structural Changes

- Package readme's (when "entryPointStrategy" is "packages") are now merged with the package index page producing a single entrypoint for packages with an associated readme.
  This aligns with the default theme and improves navigation.
- To support core routers, a "Hierarchy Summary" page has been introduced to all routers. This feature is turned off by default but can be enabled by setting "includeHierarchySummary" to "true".
- When "includeHierarchySummary" is "true", symbols with an available hierarchy now include an associated "Hierarchy" Markdown heading with a "View Summary" link as per the default theme.
- Class constructor headings now read "Constructor". This aligns to the TypeDoc internal reflection name and fixes issues with internal anchoring not resolving correctly.

### Minor Changes

- Implemented support for consuming TypeDoc core routers.
- Exported routers to public api.
- Implemented a hierarchy summary page as per default theme.
- Updated "Constructor" titles of classes to fix internal anchor issues.

### Patch Changes

- Fix incompatibility when used with "outputs" ([#788](https://github.com/typedoc2md/typedoc-plugin-markdown/issues/788)).
- Utilize "anchorPrefix" option to ensure unique anchors linking if required ([#764](https://github.com/typedoc2md/typedoc-plugin-markdown/issues/764)).

## 4.5.2 (2025-03-19)

### Patch Changes

- Ensure all file paths use forward slashes in windows ([#782](https://github.com/typedoc2md/typedoc-plugin-markdown/issues/782)).

## 4.5.1 (2025-03-18)

### Patch Changes

- Correctly handle package index paths ([#782](https://github.com/typedoc2md/typedoc-plugin-markdown/issues/782)).
- Make all options optional in PluginOptions interface ([#781](https://github.com/typedoc2md/typedoc-plugin-markdown/issues/781)).

## 4.5.0 (2025-03-16)

This release introduces support for [TypeDoc 0.28](https://github.com/TypeStrong/typedoc/blob/v0.28.0/CHANGELOG.md#v0280-2025-03-15) that contains several under-the-hood breaking API changes.

From a consumer perspective there should be no direct breaking change from the plugin itself, but there are some architectural and output structure changes to consider.

### Architectural Changes

- This plugin now utilizes TypeDoc's [router](https://typedoc.org/documents/Options.Output.html#router) feature. This implementation replaces the now deprecated `"outputFileStrategy"` option. `"outputFileStrategy"` is still supported for now, but will now point to the "member" and "module" router keys respectively. Further details are contained in the documentation website.
- Please note that separate strategies for output generation in different packages (when entryPointStrategy=packages) is no longer possible with this new architecture.

### Structural Changes

- As per TypeDoc model updates, Object literal Type Alias members are now rendered in groups ("Properties", "Methods") etc rather than under a single "Type Declaration" heading.
- A new option "`typeAliasPropertiesFormat`" has been exposed to place properties rendered from the updated structure to a table format.
- Type parameter list views have been updated to separate items with markdown headings for consistency and to improve readability when parameters have detailed explanations or complex properties. If type parameters are straightforward and few in number switching to `parametersFormat=table` might be preferable.

### Minor Changes

- Implemented custom routers for plugin to support TypeDoc 0.28 router implementation.
- Added "typeAliasPropertiesFormat" option to support TypeDoc 0.28 updated behaviour for Object literal type alias types.

### Patch Changes

- Mark object properties as optional in PluginOptions interface ([#777](https://github.com/typedoc2md/typedoc-plugin-markdown/issues/777)).

## 4.4.2 (2025-02-09)

### Patch Changes

- Handle duplicate symbols with leading underscores.
- Correctly flag optional nested parameters ([#765](https://github.com/typedoc2md/typedoc-plugin-markdown/issues/765)).
- Introduced ja theme translations as per TypeDoc 0.27.7.
- Expose anchors to relative document links (thanks @matus-vacula).

## 4.4.1 (2025-01-01)

### Patch Changes

- Correctly display inline objects for tuple optional types ([#745](https://github.com/typedoc2md/typedoc-plugin-markdown/issues/745)).
- Expose isDeprecated flag to navigation category items.

## 4.4.0 (2024-12-30)

This release introduces structural enhancements to the user interface and bug fixes to enhance overall functionality.

### Structural Changes

- Source file links are now placed inline rather than under separate "Defined in" headings. This change aligns with the default HTML theme, generates more compact output, and improves the readability of automatically generated Table of Contents (TOCs).
- Extraneous "Index" headings on module landing pages have been removed, bringing the structure in line with the default HTML theme and reducing unnecessary clutter.
- Anchor IDs are now applied to linkable symbols within table rows by default. Previously, the useHTMLAnchors option was required, but since there is no alternative way to link to these items, this behaviour is now the default.

### Minor Changes

- Expose "isDeprecated" flag to navigation model ([#747](https://github.com/typedoc2md/typedoc-plugin-markdown/issues/747)).
- Moved source link inline and exposed to all parent symbols ([#746](https://github.com/typedoc2md/typedoc-plugin-markdown/issues/746)).
- Remove extraneous "Index" headings.
- Always assign HTML anchor ids to linkable symbols within table rows.

### Patch Changes

- Always display inline object for tuple types ([#745](https://github.com/typedoc2md/typedoc-plugin-markdown/issues/745)).
- Strikeout deprecated items in reflection indexes.
- Fix inline formatting of types when when "useCodeBlocks" is used ([#742](https://github.com/typedoc2md/typedoc-plugin-markdown/issues/742)).
- Expose group descriptions to module indexes.
- Expose global documents with "packages" entryPointStrategy.

## 4.3.3 (2024-12-18)

### Patch Changes

- Correctly handle anchor resolutions with table formats.
- Fix invalid typescript syntax for type aliases inside declaration code blocks when "useCodeBlocks" is true ([#741](https://github.com/typedoc2md/typedoc-plugin-markdown/issues/741)).

## 4.3.2 (2024-12-08)

### Patch Changes

- Enable `{@link}` resolution on type alias properties ([#732](https://github.com/typedoc2md/typedoc-plugin-markdown/issues/732)).
- Remove superfluous name attribute when "useHtmlAnchors" is true..
- Escape characters inside `@link` tags.
- Fixed spacing around inline object declarations.
- Always expose type arguments of reference types as per default theme ([#733](https://github.com/typedoc2md/typedoc-plugin-markdown/issues/733)).

## 4.3.1 (2024-12-01)

### Patch Changes

- Expose type declarations to array types.
- Correctly wrap array of unions in parenthesis ([#719](https://github.com/typedoc2md/typedoc-plugin-markdown/issues/719)).
- Omit inline parameter declarations when not useful ([#720](https://github.com/typedoc2md/typedoc-plugin-markdown/issues/720)).

## 4.3.0 (2024-11-27)

This release introduces support for TypeDoc 0.27 and some additional UX features and improvements in addition to some bug fixes.

### Architectural Changes

Please see the full [TypeDoc changelog](https://typedoc.org/documents/CHANGELOG.html#v0270-2024-11-27) for additional information.

There are two TypeDoc breaking changes that might effect users of this plugin:

- TypeDoc has converted to ESM and therefore all public and local CommonJs plugins will need to be refactored to ESM.
- TypeScript <5.0 is no longer supported.

### Structural Changes

- Parameters list views have been updated to separate items with markdown headings to improve readability when parameters have detailed explanations examples, or sub-properties. If parameters are straightforward and few in number switching to `parametersFormat=table` might be preferable.
- Improved structure of curried and overloaded signatures.
- Page headings have been simplified to simply display project title as per default theme.

### New Features

- Exposed formatting with prettier options "formatWithPrettier" and "prettierConfigFile" that enables additional formatting of Markdown if Prettier is installed on a project.
- Exposed "typeDeclarationVisibility" option to provide a "compact" output structure ([#703](https://github.com/typedoc2md/typedoc-plugin-markdown/issues/703)).
- Exposed "pageTitleTemplates" option that accepts a string with placeholder or function arguments to control page titles ([#715](https://github.com/typedoc2md/typedoc-plugin-markdown/issues/715)).

### Patch Changes

- Improved structure of curried and overloaded signatures ([#714](https://github.com/typedoc2md/typedoc-plugin-markdown/issues/714)) ([#718](https://github.com/typedoc2md/typedoc-plugin-markdown/issues/718))
- The "hideGroupHeadings" option respects group order ([#716](https://github.com/typedoc2md/typedoc-plugin-markdown/issues/716))
- Handle Optional types correctly ([#719](https://github.com/typedoc2md/typedoc-plugin-markdown/issues/719)).

## 4.2.10 (2024-11-01)

### Patch Changes

- Enhanced the formatting and structure of accessor output ([#711](https://github.com/typedoc2md/typedoc-plugin-markdown/issues/711))

## 4.2.9 (2024-10-01)

### Patch Changes

- Expose `@return` block tags on declarations ([#694](https://github.com/typedoc2md/typedoc-plugin-markdown/issues/694))
- Add parentheses on function names in type declaration table views ([#696](https://github.com/typedoc2md/typedoc-plugin-markdown/issues/696))

## 4.2.8 (2024-09-22)

### Patch Changes

- Fix missing slash when public path is prefixed with http ([#688](https://github.com/typedoc2md/typedoc-plugin-markdown/issues/688))

## 4.2.7 (2024-09-05)

### Patch Changes

- Correctly handle top level custom groups in navigation ([#685](https://github.com/typedoc2md/typedoc-plugin-markdown/issues/685))
- Fix missing index descriptions for some signatures ([#670](https://github.com/typedoc2md/typedoc-plugin-markdown/issues/670))
- Add '?' for optional type declarations in tables

## 4.2.6 (2024-08-25)

### Patch Changes

- Expose missing entrypoints to navigation ([#663](https://github.com/typedoc2md/typedoc-plugin-markdown/issues/663))
- Fix missing function descriptions in indexes

## 4.2.5 (2024-08-15)

### Patch Changes

- Expose comment for arrow functions in type declarations ([#670](https://github.com/typedoc2md/typedoc-plugin-markdown/issues/670))
- Tables generated with the "htmlTable" key will include `<thead>` and `<tbody>` elements to fix MDX compatibility issues ([#671](https://github.com/typedoc2md/typedoc-plugin-markdown/issues/671))
- Expose missing descriptions with accessor keyword ([#664](https://github.com/typedoc2md/typedoc-plugin-markdown/issues/664))

## 4.2.4 (2024-08-13)

### Patch Changes

- Expose comments to reflections with the accessor keyword ([#664](https://github.com/typedoc2md/typedoc-plugin-markdown/issues/664))
- Omit constructors from category groups ([#661](https://github.com/typedoc2md/typedoc-plugin-markdown/issues/661))
- Update categories structure in navigation to match interface model

## 4.2.3 (2024-07-24)

### Patch Changes

- Fix missing return comments for const functions ([#656](https://github.com/typedoc2md/typedoc-plugin-markdown/issues/656))

## 4.2.2 (2024-07-22)

### Patch Changes

- Correctly resolve comment summary for const functions ([#656](https://github.com/typedoc2md/typedoc-plugin-markdown/issues/656))
- Fix anchor links containing generics ([#655](https://github.com/typedoc2md/typedoc-plugin-markdown/issues/655))

## 4.2.1 (2024-07-11)

### Patch Changes

- Fix missing index descriptions for signatures ([#618](https://github.com/typedoc2md/typedoc-plugin-markdown/issues/618))

## 4.2.0 (2024-07-10)

### Minor Changes

- Exposed "modulesFileName" option ([#647](https://github.com/typedoc2md/typedoc-plugin-markdown/issues/647))
- Write `.nojekyll` file if TypeDocs "githubPages" option is true ([#650](https://github.com/typedoc2md/typedoc-plugin-markdown/issues/650))
- Exposed "blockTagsPreserveOrder" option to configure ordering of comment block tags ([#627](https://github.com/typedoc2md/typedoc-plugin-markdown/issues/627)).
- Exposed "useHTMLEncodedBrackets" option for alternative angle bracket escaping([#564](https://github.com/typedoc2md/typedoc-plugin-markdown/issues/564)).

## 4.1.2 (2024-07-05)

### Patch Changes

- Support TypeDoc 0.26 relative links implementation ([#645](https://github.com/typedoc2md/typedoc-plugin-markdown/issues/645)).

## 4.1.1 (2024-06-30)

### Patch Changes

- Normalize window paths when "publicPath" is set ([#639](https://github.com/typedoc2md/typedoc-plugin-markdown/issues/639))

## 4.1.0 (2024-06-22)

### New Features

- Theme support for TypeDoc’s 0.26 localization model.
- Theme support for TypeDoc’s 0.26 documents implementation.
- Exposed a new key "htmlTable" to formatting options enabling block elements to render as intended inside table cells. Affects all existing formatting options. Fixes ([#618](https://github.com/typedoc2md/typedoc-plugin-markdown/issues/618)).
- Added new formatting options --classPropertiesFormat, --interfacePropertiesFormat and --propertyMembersFormat to further control formatting of different declaration structures.
- Supports the ability to control what table columns are rendered with the --tableColumnSettings option.

### Patch Changes

- Handle duplicate files when tagged in same group ([#625](https://github.com/typedoc2md/typedoc-plugin-markdown/issues/625))
- Fix issues with tables and block tags ([#618](https://github.com/typedoc2md/typedoc-plugin-markdown/issues/618))

## 4.0.3 (2024-05-27)

### Patch Changes

- Remove superfluous quotes from prop names ([#619](https://github.com/typedoc2md/typedoc-plugin-markdown/issues/619))
- Fix display of index descriptions in tables ([#618](https://github.com/typedoc2md/typedoc-plugin-markdown/issues/618))

## 4.0.2 (2024-05-15)

### Patch Changes

- Fix symbol url anchors when "flattenOutputFiles" is "true" ([#616](https://github.com/typedoc2md/typedoc-plugin-markdown/issues/616))
- Normalize line breaks and tags within table columns ([#615](https://github.com/typedoc2md/typedoc-plugin-markdown/issues/615))
- Remove superfluous spaces and symbol on external links ([#614](https://github.com/typedoc2md/typedoc-plugin-markdown/issues/614))
- Escape all angle brackets with "santizeComments" ([#612](https://github.com/typedoc2md/typedoc-plugin-markdown/issues/612))
- Correctly handle quoted symbol names ([#611](https://github.com/typedoc2md/typedoc-plugin-markdown/issues/611))
- Correctly handle excludeScopesInPaths in windows ([#610](https://github.com/typedoc2md/typedoc-plugin-markdown/issues/610))

## 4.0.1 (2024-05-07)

### Patch Changes

- Remove superfluous newlines from table column descriptions ([#591](https://github.com/typedoc2md/typedoc-plugin-markdown/issues/591)).
- Handle multiple `@example` tags on same reflection.
- Fix missing extended by definitions.
- Escape Symbols with signatures correctly.

## 4.0.0 (2024-05-03)

> v4 is a major release that includes a number of bug fixes, new features and UI improvements.

### Architectural Changes

- Handlebars as a dependency has been removed.
- Updated customization model with the ability to set hooks, events and custom theming.
- Exposed navigation structure.

### New Features

- Updated output file structure.
- Improved and cleaner UI.
- A set of updated and additional new options with comprehensive documentation.
- Exported option types and JSON schema.

### Structural Changes

- Each module member is now output to its own file by default. See option `--outputFileStrategy`. To achieve the same output as v3 (whereby only Classes, Enums and Interfaces have their own file), set the option `membersWithOwnFile` option.
- Parameters are output as a list by default. To achieve the same output as v3 (where parameters are output as a table), use option `--parametersFormat=table`.

### Breaking Changes

- Because the file structure has changed you may need to update any cross references to files in your documentation.
- Setting `theme` to `"markdown"` is no longer required and should be removed.
- The option `indexTitle` has been removed. Please use the `"title.indexPage"` key with option `--textContentMappings`.
- The option `allReflectionsHaveOwnDocument` has been removed (this behaviour is now the default). Please see option `outputFileStrategy`](/docs/options#outputfilestrategy).
- The option `entryDocument` has been renamed to `entryFileName` to better reflect its purpose.
- The option `namedAnchors` has been renamed to `useHTMLAnchors` to better reflect its purpose.
- The option `hideInPageTOC` has been removed. In-page TOC are no longer included by default.
- The option `objectLiteralTypeDeclarationStyle` has been removed. Please use option `--typeDeclarationFormat=list`.

### Bug Fixes

- Duplication in callback/callable/function properties. ([#581](https://github.com/typedoc2md/typedoc-plugin-markdown/issues/581)).
- @experimental / @internal annotations. ([#556](https://github.com/typedoc2md/typedoc-plugin-markdown/issues/556))
- Fix events output and strike-through deprecated items. ([#534](https://github.com/typedoc2md/typedoc-plugin-markdown/issues/534))
- Class static functions are no longer marked. ([#533](https://github.com/typedoc2md/typedoc-plugin-markdown/issues/533))
- @example block not rendered with Headline ([#501](https://github.com/typedoc2md/typedoc-plugin-markdown/issues/501))
- Support for categories ([#499](https://github.com/typedoc2md/typedoc-plugin-markdown/issues/499))
- Correctly resolve package readme urls from member pages. ([#483](https://github.com/typedoc2md/typedoc-plugin-markdown/issues/483))
- Add the ability to add a separate frontmatter for readme file. ([#469](https://github.com/typedoc2md/typedoc-plugin-markdown/issues/469))
- Items in tables are not linkable. ([#463](https://github.com/typedoc2md/typedoc-plugin-markdown/issues/463))
- Custom i18n texts. ([#458](https://github.com/typedoc2md/typedoc-plugin-markdown/issues/458))
- How to improve the formatting for types?. ([#456](https://github.com/typedoc2md/typedoc-plugin-markdown/issues/456))
- How to change title format. ([#450](https://github.com/typedoc2md/typedoc-plugin-markdown/issues/450))
- Export Docusaurus plugin options type. ([#440](https://github.com/typedoc2md/typedoc-plugin-markdown/issues/440))
- How to export interface as a table. ([#403](https://github.com/typedoc2md/typedoc-plugin-markdown/issues/403))
- Broken Link caused by Typescript class being defined in an index file. ([#402](https://github.com/typedoc2md/typedoc-plugin-markdown/issues/403))
- Markdown plugin inserts unnecessary escape characters. ([#398](https://github.com/typedoc2md/typedoc-plugin-markdown/issues/398))
- Potential bug with optional function argument. ([#396](https://github.com/typedoc2md/typedoc-plugin-markdown/issues/396))
- Respect monorepo `readmeFile` configuration ([#383](https://github.com/typedoc2md/typedoc-plugin-markdown/issues/383))
- Embed all objects under a Module/Namespace onto single page. ([#338](https://github.com/typedoc2md/typedoc-plugin-markdown/issues/338))
- Extra spaces when merging lines in a table. ([#331](https://github.com/typedoc2md/typedoc-plugin-markdown/issues/331))
- Does not support namespace (or module) and interface with same name. ([#300](https://github.com/typedoc2md/typedoc-plugin-markdown/issues/300))
- Integration with VitePress? ([#287](https://github.com/typedoc2md/typedoc-plugin-markdown/issues/287))
- Typedoc comments with text wrapped in `<` and `>` breaks Docusaurus Markdown parser. ([#276](https://github.com/typedoc2md/typedoc-plugin-markdown/issues/276))
- Navigation support? ([#262](https://github.com/typedoc2md/typedoc-plugin-markdown/issues/262))
- Sidebar Category Support? ([#213](https://github.com/typedoc2md/typedoc-plugin-markdown/issues/213))
- Properties as Table like function properties. ([#109](https://github.com/typedoc2md/typedoc-plugin-markdown/issues/109))
- Provide a link/excerpt/screenshot to a demo/example rendered output ([#102](https://github.com/typedoc2md/typedoc-plugin-markdown/issues/102))
