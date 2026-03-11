/* eslint-disable react-native/no-inline-styles */
import * as React from 'react';
import Svg, { Mask, Path, G } from 'react-native-svg';
const SvgComponent = (props: any) => (
  <Svg
    width="18"
    height="19"
    viewBox="0 0 18 19"
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    {...props}
  >
    <Mask
      id="a"
      width={18}
      height={19}
      x={0}
      y={0}
      maskUnits="userSpaceOnUse"
      style={{
        maskType: 'luminance',
      }}
    >
      <Path
        fill="#fff"
        fillRule="evenodd"
        d="M.666.833h17.083v17.921H.666V.834Z"
        clipRule="evenodd"
      />
    </Mask>
    <G mask="url(#a)">
      <Path
        fill="#1B6013"
        fillRule="evenodd"
        d="M10.43 12.743c1.004 0 1.82.81 1.82 1.807v2.563c0 .215.172.386.392.391h1.588c1.252 0 2.27-1.005 2.27-2.24v-7.27a1.397 1.397 0 0 0-.556-1.09l-5.495-4.382a2.013 2.013 0 0 0-2.509.001L2.484 6.902c-.361.274-.564.674-.568 1.106v7.256c0 1.235 1.018 2.24 2.27 2.24h1.603c.225 0 .409-.179.409-.399 0-.048.006-.096.016-.142V14.55c0-.99.811-1.8 1.807-1.807h2.41Zm3.8 6.011h-1.603c-.918-.021-1.627-.742-1.627-1.64V14.55a.565.565 0 0 0-.57-.557H8.025a.564.564 0 0 0-.561.557v2.555a.605.605 0 0 1-.026.18 1.658 1.658 0 0 1-1.65 1.47H4.186c-1.94 0-3.519-1.566-3.519-3.49V8.002a2.628 2.628 0 0 1 1.05-2.086L7.16 1.546a3.26 3.26 0 0 1 4.067-.002l5.485 4.375a2.631 2.631 0 0 1 1.036 2.066v7.28c0 1.924-1.578 3.49-3.519 3.49Z"
        clipRule="evenodd"
      />
    </G>
  </Svg>
);
export default SvgComponent;
