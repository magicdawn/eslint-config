import { sxzz } from "@sxzz/eslint-config";
import { Linter } from "eslint";
export * from "@sxzz/eslint-config";
type SxzzArgs = Parameters<typeof sxzz>;
type SxzzOptions = SxzzArgs[0];
type Rest<T extends any[]> = T extends [any?, ...infer B] ? B : [];
type UserConfig = Rest<SxzzArgs>[number];
type SortImportOptions = {
  internalPattern?: string[];
  groups?: string[];
};
interface MixedOptions extends Exclude<SxzzOptions, undefined> {
  sortImport?: SortImportOptions;
}
export declare function fromSxzz(options?: MixedOptions, ...moreConfigs: UserConfig[]): ReturnType<typeof sxzz>;
export type GetRuleOptions<T extends Linter.RuleEntry> = T extends Linter.RuleSeverityAndOptions<infer Options> ? Options : never;
export declare const mgCustomIgnoreConfig: Linter.Config;
export declare const mgCustomRules: {
  readonly eslintCore: {
    readonly 'prefer-arrow-callback': "off";
    readonly 'no-constant-condition': "off";
    readonly 'no-void': "off";
    readonly 'no-restricted-syntax': "off";
    readonly 'no-console': "off";
    readonly 'no-duplicate-imports': "off";
    readonly 'prefer-const': ["warn", {
      readonly destructuring: "all";
    }];
    readonly 'array-callback-return': "off";
    readonly 'no-useless-assignment': "off";
    readonly 'no-lonely-if': "off";
  };
  readonly special__typeImport: {
    readonly 'no-duplicate-imports': "off";
    readonly '@typescript-eslint/consistent-type-imports': ["warn", {
      readonly fixStyle: "inline-type-imports";
    }];
  };
  /**
   * TODO: 很多垃圾规则
   */
  readonly unicorn: {
    readonly 'unicorn/prefer-global-this': "off";
    readonly 'unicorn/no-useless-undefined': "off";
    readonly 'unicorn/no-unused-array-method-return': "off";
    readonly 'unicorn/no-useless-iterator-to-array': "off";
    readonly 'unicorn/no-declarations-before-early-exit': "off";
    readonly 'unicorn/throw-new-error': "off";
    readonly 'unicorn/require-css-escape': "off";
    readonly 'unicorn/no-exports-in-scripts': "off";
    readonly 'unicorn/no-top-level-side-effects': "off";
    readonly 'unicorn/no-global-object-property-assignment': "off";
    readonly 'unicorn/no-unnecessary-global-this': "off";
    readonly 'unicorn/explicit-timer-delay': "off";
    readonly 'unicorn/no-array-from-fill': "off";
    readonly 'unicorn/no-unnecessary-nested-ternary': "off";
    readonly 'unicorn/no-useless-continue': "off";
    readonly 'unicorn/prefer-early-return': "off";
    readonly 'unicorn/prefer-boolean-return': "off";
    readonly 'unicorn/prefer-array-flat-map': "off";
    readonly 'unicorn/prefer-array-index-of': "off";
    readonly 'unicorn/prefer-array-some': "off";
    readonly 'unicorn/no-array-reduce': "off";
    readonly 'unicorn/no-negated-array-predicate': "off";
    readonly 'unicorn/prefer-string-trim-start-end': "off";
    readonly 'unicorn/prefer-string-raw': "off";
    readonly 'unicorn/prefer-query-selector': "off";
    readonly 'unicorn/prefer-dom-node-append': "off";
    readonly 'unicorn/prefer-dom-node-dataset': "off";
    readonly 'unicorn/prefer-add-event-listener': "off";
    readonly 'unicorn/prefer-single-call': "off";
    readonly 'unicorn/prefer-reflect-apply': "off";
    readonly 'unicorn/prefer-modern-dom-apis': "off";
    readonly 'unicorn/catch-error-name': "off";
    readonly 'unicorn/consistent-function-scoping': "off";
    readonly 'unicorn/filename-case': "off";
    readonly 'unicorn/no-negated-condition': "off";
    readonly 'unicorn/prefer-default-parameters': "off";
    readonly 'unicorn/prefer-minimal-ternary': "off";
    readonly 'unicorn/no-lonely-if': "off";
    readonly 'unicorn/text-encoding-identifier-case': "off";
    readonly 'unicorn/prefer-logical-operator-over-ternary': "off";
    readonly 'unicorn/no-array-sort': "off";
    readonly 'unicorn/no-array-reverse': "off";
  };
  readonly disableMorePrefer: {
    readonly 'prefer-template': "off";
    readonly 'e18e/prefer-timer-args': "off";
    readonly 'e18e/prefer-regex-test': "off";
    readonly 'e18e/prefer-array-some': "off";
    readonly 'e18e/prefer-static-regex': "off";
    readonly 'e18e/prefer-string-fromcharcode': "off";
  };
  readonly tseslint: {
    readonly '@typescript-eslint/ban-ts-comment': "off";
    readonly '@typescript-eslint/no-unused-vars': "off";
    readonly '@typescript-eslint/no-non-null-assertion': "off";
    readonly '@typescript-eslint/no-explicit-any': "off";
    readonly '@typescript-eslint/no-namespace': "off";
    readonly '@typescript-eslint/no-unused-expressions': "off";
    readonly '@typescript-eslint/prefer-literal-enum-member': "off";
    readonly '@typescript-eslint/no-this-alias': "off";
  };
  readonly import: {
    readonly 'import/no-mutable-exports': "off";
    readonly 'import/no-default-export': "off";
    readonly 'unused-imports/no-unused-imports': "warn";
    readonly 'unused-imports/no-unused-vars': "off";
  };
  readonly dts: {
    readonly 'no-var': "off";
    readonly 'vars-on-top': "off";
  };
  readonly pnpm: {
    readonly 'pnpm/yaml-no-duplicate-catalog-item': "off";
    readonly 'pnpm/yaml-enforce-settings': "off";
  };
};