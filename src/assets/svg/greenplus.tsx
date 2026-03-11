import * as React from 'react';
import Svg, { Rect, Path } from 'react-native-svg';
const SvgComponent = (props: any) => (
  <Svg
    width="24"
    height="24"
    viewBox="0 0 24 24"
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    {...props}
  >
    <Rect width={24} height={24} fill="#1B6013" rx={12} />
    <Path
      fill="#fff"
      d="M13.177 11.25V6H11.56v5.25H5.895v1.5h5.664V18h1.618v-5.25h5.665v-1.5h-5.665Z"
    />
  </Svg>
);
export default SvgComponent;
