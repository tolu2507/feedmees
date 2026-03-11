import * as React from 'react';
import Svg, { Path } from 'react-native-svg';
const SvgComponent = (props: any) => (
  <Svg
    width="17"
    height="16"
    viewBox="0 0 17 16"
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    {...props}
  >
    <Path
      fill="#1B6013"
      d="M6.44 13.78a.495.495 0 0 1-.354-.147.503.503 0 0 1 0-.706l4.347-4.347a.82.82 0 0 0 0-1.16L6.086 3.073a.503.503 0 0 1 0-.706.503.503 0 0 1 .707 0l4.347 4.346c.34.34.533.8.533 1.287 0 .487-.187.947-.533 1.287l-4.347 4.346a.524.524 0 0 1-.353.147Z"
    />
  </Svg>
);
export default SvgComponent;
