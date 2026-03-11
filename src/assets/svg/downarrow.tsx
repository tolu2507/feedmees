import * as React from 'react';
import Svg, { Path } from 'react-native-svg';
const SvgComponent = (props: any) => (
  <Svg
    width="16"
    height="16"
    viewBox="0 0 16 16"
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    {...props}
  >
    <Path
      fill="#475467"
      d="M7.999 11.2c-.467 0-.933-.18-1.287-.533L2.366 6.32a.503.503 0 0 1 0-.707.503.503 0 0 1 .706 0L7.42 9.96c.32.32.84.32 1.16 0l4.347-4.347a.503.503 0 0 1 .706 0 .503.503 0 0 1 0 .707l-4.346 4.347c-.354.353-.82.533-1.287.533Z"
    />
  </Svg>
);
export default SvgComponent;
