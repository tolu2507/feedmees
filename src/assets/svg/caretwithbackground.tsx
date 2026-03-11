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
    <Rect width={44} height={44} fill="#F2F4F7" rx={22} />
    <Path
      fill="#292D32"
      d="M24.5 29.225a.618.618 0 0 1-.441-.183l-5.434-5.433a2.284 2.284 0 0 1 0-3.217l5.434-5.433a.629.629 0 0 1 .883 0 .629.629 0 0 1 0 .883l-5.433 5.433c-.4.4-.4 1.05 0 1.45l5.433 5.434a.629.629 0 0 1 0 .883.655.655 0 0 1-.442.183Z"
    />
  </Svg>
);
export default SvgComponent;
