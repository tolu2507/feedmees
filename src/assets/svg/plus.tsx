import * as React from 'react';
import Svg, { Path } from 'react-native-svg';
const SvgComponent = (props:any) => (
  <Svg
    width="20"
    height="20"
    viewBox="0 0 20 20"
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    {...props}
  >
    <Path
      fill="#1B6013"
      d="M15 10.625H5A.63.63 0 0 1 4.375 10 .63.63 0 0 1 5 9.375h10a.63.63 0 0 1 .625.625.63.63 0 0 1-.625.625Z"
    />
    <Path
      fill="#1B6013"
      d="M10 15.625A.63.63 0 0 1 9.375 15V5A.63.63 0 0 1 10 4.375a.63.63 0 0 1 .625.625v10a.63.63 0 0 1-.625.625Z"
    />
  </Svg>
);
export default SvgComponent;
