import * as React from 'react';
import Svg, { Path } from 'react-native-svg';
const SvgComponent = (props: any) => (
  <Svg
    width="12"
    height="14"
    viewBox="0 0 12 14"
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    {...props}
  >
    <Path
      fill="#1B6013"
      fillRule="evenodd"
      d="M0 5.879C0 2.812 2.563.333 5.662.333c3.109 0 5.671 2.479 5.671 5.546 0 1.545-.562 2.98-1.487 4.195a14.71 14.71 0 0 1-3.694 3.428c-.324.212-.616.228-.972 0a14.427 14.427 0 0 1-3.693-3.428C.561 8.858 0 7.424 0 5.88Zm3.796.172c0 1.028.838 1.835 1.866 1.835 1.029 0 1.875-.807 1.875-1.835 0-1.02-.846-1.866-1.875-1.866A1.876 1.876 0 0 0 3.796 6.05Z"
      clipRule="evenodd"
    />
  </Svg>
);
export default SvgComponent;
