import * as React from 'react';
import Svg, { Rect, Path } from 'react-native-svg';
const SvgComponent = (props: any) => (
  <Svg
    width="16"
    height="16"
    viewBox="0 0 16 16"
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    {...props}
  >
    <Rect width={16} height={16} fill="#1B6013" rx={8} />
    <Path
      fill="#fff"
      d="M7.148 10.303a.45.45 0 0 1-.319-.132l-1.698-1.7a.453.453 0 0 1 0-.636.453.453 0 0 1 .636 0l1.38 1.381 3.086-3.085a.453.453 0 0 1 .636 0 .453.453 0 0 1 0 .636L7.466 10.17a.45.45 0 0 1-.318.132Z"
    />
  </Svg>
);
export default SvgComponent;
