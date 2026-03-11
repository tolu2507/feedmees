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
      d="M5.312 13.02a.5.5 0 0 1-.048-.65l.048-.057L9.625 8 5.312 3.687a.5.5 0 0 1-.048-.65l.048-.057a.5.5 0 0 1 .651-.048l.057.048 4.666 4.667a.5.5 0 0 1 .049.65l-.049.057L6.02 13.02a.5.5 0 0 1-.708 0Z"
    />
  </Svg>
);
export default SvgComponent;
