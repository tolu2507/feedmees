import * as React from 'react';
import Svg, { Rect } from 'react-native-svg';
const SvgComponent = (props: any) => (
  <Svg
    width="16"
    height="16"
    viewBox="0 0 16 16"
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    {...props}
  >
    <Rect width={15} height={15} x={0.5} y={0.5} fill="#fff" rx={7.5} />
    <Rect width={15} height={15} x={0.5} y={0.5} stroke="#D0D5DD" rx={7.5} />
  </Svg>
);
export default SvgComponent;
