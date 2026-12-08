/**
 * Generic rule-map shape shared by both ESLint and Oxlint rule layers.
 */
export type SharedRulesMap = Record<string, unknown>;

/**
 * Flags passed by a consumer to turn optional rule groups on or off.
 */
export type RuleGroupFlags = Readonly<Record<string, boolean | undefined>>;

/**
 * Declarative definition of one optional rule group inside a config layer.
 */
export type RuleGroup = {
  /**
   * Whether the group is enabled when the consumer omits its flag.
   */
  readonly defaultEnabled: boolean;
  /**
   * Rule-name prefixes expanded against the upstream preset and set to `off` when the group is disabled.
   */
  readonly prefixes?: readonly string[];
  /**
   * Explicit rule overrides applied when the group is disabled.
   */
  readonly whenDisabled?: Readonly<SharedRulesMap>;
  /**
   * Explicit rule overrides applied when the group is enabled.
   */
  readonly whenEnabled?: Readonly<SharedRulesMap>;
};
