/* eslint-disable react-native/no-inline-styles */
import * as React from 'react';
import Svg, { Path } from 'react-native-svg';

const X = (props: any) => (
  <Svg
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    style={{
      marginRight: 20,
      marginTop: 10,
    }}
    {...props}
  >
    <Path
      fill="currentColor"
      fillRule="evenodd"
      d="M12.854 2.854a.5.5 0 0 0-.708-.708L7.5 6.793 2.854 2.146a.5.5 0 1 0-.708.708L6.793 7.5l-4.647 4.646a.5.5 0 0 0 .708.708L7.5 8.207l4.646 4.647a.5.5 0 0 0 .708-.708L8.207 7.5l4.647-4.646Z"
      clipRule="evenodd"
    />
  </Svg>
);
export default X;
