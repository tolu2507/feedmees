/* eslint-disable react-native/no-inline-styles */
import * as React from 'react';
import Svg, { Rect, Mask, Path, G } from 'react-native-svg';
const SvgComponent = (props: any) => (
  <Svg
    width="40"
    height="40"
    viewBox="0 0 40 40"
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    {...props}
  >
    <Rect width={40} height={40} fill="#1B6013" rx={20} />
    <Mask
      id="a"
      width={14}
      height={12}
      x={13}
      y={16}
      maskUnits="userSpaceOnUse"
      style={{
        maskType: 'luminance',
      }}
    >
      <Path
        fill="#fff"
        fillRule="evenodd"
        d="M13.334 16.36h13.057v10.788H13.334V16.36Z"
        clipRule="evenodd"
      />
    </Mask>
    <G mask="url(#a)">
      <Path
        fill="#fff"
        fillRule="evenodd"
        d="M16.478 17.36c-.294 0-1.277.119-1.559 1.641l-.515 4c-.167 1.122-.038 1.934.386 2.426.418.485 1.166.721 2.286.721h5.565c.699 0 1.653-.14 2.229-.805.457-.527.614-1.312.468-2.334l-.52-4.035c-.221-.994-.805-1.614-1.554-1.614h-6.786Zm6.163 9.788h-5.565c-1.429 0-2.424-.35-3.044-1.07-.622-.72-.83-1.803-.618-3.215l.518-4.017c.34-1.842 1.583-2.486 2.546-2.486h6.786c.966 0 2.142.642 2.538 2.443l.526 4.071c.189 1.314-.047 2.368-.702 3.124-.652.752-1.684 1.15-2.985 1.15Z"
        clipRule="evenodd"
      />
    </G>
    <Path
      fill="#fff"
      fillRule="evenodd"
      d="M22.732 17.213a.5.5 0 0 1-.5-.5 2.383 2.383 0 0 0-2.38-2.38h-.01a2.4 2.4 0 0 0-1.682.694 2.397 2.397 0 0 0-.701 1.687.5.5 0 0 1-1 0c0-.893.363-1.766.995-2.396a3.408 3.408 0 0 1 2.386-.984h.014a3.383 3.383 0 0 1 3.378 3.38.5.5 0 0 1-.5.5ZM21.83 20.216h-.031a.5.5 0 0 1 0-1c.276 0 .515.224.515.5s-.209.5-.485.5ZM17.942 20.216h-.03a.5.5 0 0 1 0-1c.276 0 .515.224.515.5s-.209.5-.485.5Z"
      clipRule="evenodd"
    />
  </Svg>
);
export default SvgComponent;
