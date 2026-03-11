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
      fill="#2D264B"
      fillRule="evenodd"
      d="M9.166.208a8.125 8.125 0 1 0 0 16.25 8.125 8.125 0 0 0 0-16.25ZM2.291 8.333a6.875 6.875 0 1 1 13.75 0 6.875 6.875 0 0 1-13.75 0Z"
      clipRule="evenodd"
    />
    <Path
      fill="#2D264B"
      d="M16.275 14.558a.625.625 0 1 0-.884.884l3.333 3.333a.625.625 0 0 0 .884-.883l-3.333-3.334Z"
    />
  </Svg>
);
export default SvgComponent;
