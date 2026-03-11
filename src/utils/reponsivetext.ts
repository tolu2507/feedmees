import {Dimensions, PixelRatio} from 'react-native';

const {width} = Dimensions.get('window');

const isTablet = width >= 600;

// Design width — base scale reference (e.g. iPhone 11 = 375dp)
const guidelineBaseWidth = isTablet ? 600 : 393;

/**
 * Returns a responsive font size with optional font scaling and min/max constraints.
 *
 * @param size Original font size (e.g., 16)
 * @param options Optional config:
 *    - withFontScale: include user font scaling (default: true)
 *    - min: minimum font size allowed
 *    - max: maximum font size allowed
 */
export function responsiveFontSize(
  size: number,
  options?: {
    withFontScale?: boolean;
    min?: number;
    max?: number;
  },
): number {
  const {withFontScale = true, min, max} = options || {};

  const deviceScaleFactor = width / guidelineBaseWidth;
  const fontScale = withFontScale ? PixelRatio.getFontScale() : 1;

  let scaled = size * deviceScaleFactor * fontScale;

  if (min !== undefined) {
    scaled = Math.max(min, scaled);
  }

  if (max !== undefined) {
    scaled = Math.min(max, scaled);
  }

  

  return scaled;
}
