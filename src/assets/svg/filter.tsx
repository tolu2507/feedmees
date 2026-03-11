import * as React from 'react';
import Svg, { Path } from 'react-native-svg';
const SvgComponent = (props: any) => (
  <Svg
    width="20"
    height="20"
    viewBox="0 0 20 20"
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    {...props}
  >
    <Path
      fill="#2D264B"
      fillRule="evenodd"
      d="M5 3.542a2.292 2.292 0 1 0 0 4.583 2.292 2.292 0 0 0 0-4.583ZM3.96 5.833a1.042 1.042 0 1 1 2.083 0 1.042 1.042 0 0 1-2.083 0Z"
      clipRule="evenodd"
    />
    <Path
      fill="#2D264B"
      d="M10 5.208a.625.625 0 1 0 0 1.25h6.667a.625.625 0 1 0 0-1.25h-6.666Z"
    />
    <Path
      fill="#2D264B"
      fillRule="evenodd"
      d="M15 11.875a2.292 2.292 0 1 0 0 4.583 2.292 2.292 0 0 0 0-4.583Zm-1.041 2.292a1.042 1.042 0 1 1 2.083 0 1.042 1.042 0 0 1-2.083 0Z"
      clipRule="evenodd"
    />
    <Path
      fill="#2D264B"
      d="M3.334 13.542a.625.625 0 1 0 0 1.25h6.667a.625.625 0 0 0 0-1.25H3.334Z"
    />
  </Svg>
);
export default SvgComponent;
