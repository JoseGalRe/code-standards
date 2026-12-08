import type { StylisticCustomizeOptions } from '@stylistic/eslint-plugin';

/**
 * Options of the `stylistic` layer: the options of `@stylistic/eslint-plugin`'s `configs.customize()` with this
 * repository's defaults, plus the line length.
 *
 * `pluginName` is not configurable: the layer always registers the plugin as `style`, so its rules are `style/*`.
 */
export type StylisticConfig = Omit<StylisticCustomizeOptions, 'pluginName'> & {
  /**
   * Maximum line length enforced by `style/max-len`.
   *
   * @default 128
   */
  maxLength?: number;
};
