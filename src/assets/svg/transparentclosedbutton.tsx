import * as React from 'react';
import Svg, { Path } from 'react-native-svg';
const SvgComponent = (props: any) => (
  <Svg
    width="18"
    height="18"
    viewBox="0 0 18 18"
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    {...props}
  >
    <Path
      stroke="#98A2B3"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={0.96}
      d="M9 17A8 8 0 1 0 9 1a8 8 0 0 0 0 16ZM11.4 6.6l-4.8 4.8M6.6 6.6l4.8 4.8"
    />
  </Svg>
);
export default SvgComponent;
