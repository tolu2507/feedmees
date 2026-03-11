import * as React from 'react';
import Svg, { Path } from 'react-native-svg';
const SvgComponent = (props: any) => (
  <Svg
    width="20"
    height="20"
    viewBox="0 0 20 20"
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    {...props}
  >
    <Path
      fill="#6B6B6B"
      fillOpacity={0.6}
      d="M10 1.25a8.75 8.75 0 1 0 .001 17.501A8.75 8.75 0 0 0 10 1.25Zm.625 12.969c0 .086-.07.156-.156.156H9.53a.157.157 0 0 1-.156-.156V8.906c0-.086.07-.156.156-.156h.938c.086 0 .156.07.156.156v5.313ZM10 7.5a.938.938 0 0 1 0-1.875.938.938 0 0 1 0 1.875Z"
    />
  </Svg>
);
export default SvgComponent;
