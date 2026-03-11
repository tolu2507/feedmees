import * as React from 'react';
import Svg, { Rect, Path } from 'react-native-svg';
const SvgComponent = (props: any) => (
  <Svg
    width="44"
    height="44"
    viewBox="0 0 44 44"
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    {...props}
  >
    <Rect width={44} height={44} fill="#fff" rx={22} />
    <Path
      fill="#000"
      fillRule="evenodd"
      d="m22 23.768 4.42 4.42a1.25 1.25 0 0 0 1.768-1.769L23.767 22l4.42-4.42a1.25 1.25 0 0 0-1.768-1.767L22 20.233l-4.419-4.42a1.251 1.251 0 0 0-2.15.879 1.25 1.25 0 0 0 .382.888l4.42 4.42-4.42 4.42a1.25 1.25 0 1 0 1.769 1.767L22 23.768Z"
      clipRule="evenodd"
    />
  </Svg>
);
export default SvgComponent;
