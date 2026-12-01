import type { Linter } from 'eslint'

export const mgCustomIgnoreConfig: Linter.Config = {
  name: 'mg/custom-ignore',
  ignores: [
    'dist/',
    '**/*.module.{css,less,scss}.d.ts', // generated
  ],
}

export const mgCustomRules = {
  eslintCore: {
    'prefer-arrow-callback': 'off',
    'no-constant-condition': 'off',
    'no-void': 'off',
    'no-restricted-syntax': 'off',
    'no-console': 'off',
    'no-duplicate-imports': 'off',
    'prefer-const': ['warn', { destructuring: 'all' }],
    'array-callback-return': 'off', // this rule is useful, but current habit don't use it. Enable after it cause a serious bug
    'no-useless-assignment': 'off',
    'no-lonely-if': 'off', // this change the meaning of WHAT-I-WANT-TO-DO
  },

  // import {type X} from 'x'
  special__typeImport: {
    'no-duplicate-imports': 'off',
    '@typescript-eslint/consistent-type-imports': ['warn', { fixStyle: 'inline-type-imports' }],
  },

  /**
   * TODO: 很多垃圾规则
   */
  unicorn: {
    // #region 错误的规则
    'unicorn/prefer-global-this': 'off', // 有些语义不一样...
    'unicorn/no-useless-undefined': 'off', // 返回值期望 string|undefined, `return` 会认为是 void
    // Cheerio 被认为是 iterator, 但实际上可能不是 iterator, 而只是实现了 map toArray 方法
    // 但 iterator toArray at end 确实符合我的想法
    // 'unicorn/prefer-iterator-to-array-at-end': 'off',

    // 规则缺陷:仅靠方法名推断

    // drizzle-orm `db.insert(table).values()` 被识别成 Array
    'unicorn/no-unused-array-method-return': 'off',

    // cheerio 需要 toArray, 被识别成 iterator
    'unicorn/no-useless-iterator-to-array': 'off',

    'unicorn/no-declarations-before-early-exit': 'off', // 比如 react FC: 未识别的 hooks + early return
    'unicorn/throw-new-error': 'off', // 此规则要求所有的 AbcError() 必须 new, 如 better-result TaggedError definition 不是 throw
    // #endregion

    /* #region 实现过于简单，以至于错误的实现 */
    'unicorn/require-css-escape': 'off',
    /* #endregion */

    // #region 多管闲事
    'unicorn/no-exports-in-scripts': 'off',
    'unicorn/no-top-level-side-effects': 'off',
    'unicorn/no-global-object-property-assignment': 'off',
    'unicorn/no-unnecessary-global-this': 'off',
    'unicorn/explicit-timer-delay': 'off',
    // #endregion

    // #region 改变实现 | 改变语义 | 不方便扩展
    'unicorn/no-array-from-fill': 'off',
    'unicorn/no-unnecessary-nested-ternary': 'off',
    'unicorn/no-useless-continue': 'off',
    'unicorn/prefer-early-return': 'off',
    'unicorn/prefer-boolean-return': 'off',
    // #endregion

    // #region disable-prefer: I know what I'm doing
    // array
    'unicorn/prefer-array-flat-map': 'off',
    'unicorn/prefer-array-index-of': 'off',
    'unicorn/prefer-array-some': 'off',
    'unicorn/no-array-reduce': 'off',
    'unicorn/no-negated-array-predicate': 'off',

    // string
    'unicorn/prefer-string-trim-start-end': 'off',
    'unicorn/prefer-string-raw': 'off',

    // dom API
    'unicorn/prefer-query-selector': 'off',
    'unicorn/prefer-dom-node-append': 'off',
    'unicorn/prefer-dom-node-dataset': 'off',
    'unicorn/prefer-add-event-listener': 'off',
    'unicorn/prefer-single-call': 'off',
    'unicorn/prefer-reflect-apply': 'off',

    // 1. insertAdjacentElement is so nice & intuitive, but U prefer other !!!
    // 2. I changed my mind
    //   beforebegin: refNode.before(newNode) hard to read, but shorter
    //   afterend: 		refNode.after(newNode) 	hard to read, but shorter
    //
    // 	refNode.after(newNode) means: let newNode after refNode, but the sentence looks like refNode after newNode
    // 	The right way: (pseudo code via prototype method or static method)
    // 			newNode.before(refNode)
    // 			newNode.after(refNode)
    //
    // better use modern
    //   afterbegin:	parentNode.prepend(newNode)
    //   beforeend:		parentNode.append(newNode)
    //
    // I change my mind again. (Apr 2026)
    // `insertAdjacentElement` intuitive wins
    //
    'unicorn/prefer-modern-dom-apis': 'off',

    // misc
    'unicorn/catch-error-name': 'off',
    'unicorn/consistent-function-scoping': 'off',
    'unicorn/filename-case': 'off',
    'unicorn/no-negated-condition': 'off',
    'unicorn/prefer-default-parameters': 'off',
    'unicorn/prefer-minimal-ternary': 'off',
    'unicorn/no-lonely-if': 'off',
    'unicorn/text-encoding-identifier-case': 'off', // utf8 vs utf-8 都比较常用, so whatever
    'unicorn/prefer-logical-operator-over-ternary': 'off',
    // #endregion

    // #region Baseline: 2023 newly available
    'unicorn/no-array-sort': 'off',
    'unicorn/no-array-reverse': 'off',
    // #endregion
  },

  disableMorePrefer: {
    'prefer-template': 'off',
    'e18e/prefer-timer-args': 'off',
    'e18e/prefer-regex-test': 'off',
    'e18e/prefer-array-some': 'off',
    'e18e/prefer-static-regex': 'off', // the plugin don't know which is static
    'e18e/prefer-string-fromcharcode': 'off',
  },

  tseslint: {
    '@typescript-eslint/ban-ts-comment': 'off',
    '@typescript-eslint/no-unused-vars': 'off',
    '@typescript-eslint/no-non-null-assertion': 'off',
    '@typescript-eslint/no-explicit-any': 'off',
    '@typescript-eslint/no-namespace': 'off',
    '@typescript-eslint/no-unused-expressions': 'off',
    '@typescript-eslint/prefer-literal-enum-member': 'off',
    '@typescript-eslint/no-this-alias': 'off', // 我也不想用啊, 有时候确实需要
  },

  import: {
    'import/no-mutable-exports': 'off',
    'import/no-default-export': 'off',
    'unused-imports/no-unused-imports': 'warn',
    'unused-imports/no-unused-vars': 'off',
  },

  dts: {
    // dts: global augmentation use `var`
    'no-var': 'off',
    'vars-on-top': 'off',
  },

  pnpm: {
    'pnpm/yaml-no-duplicate-catalog-item': 'off', // I need this
    'pnpm/yaml-enforce-settings': 'off', // 你在教我做事?
  },
} as const satisfies Record<string, Linter.RulesRecord>
