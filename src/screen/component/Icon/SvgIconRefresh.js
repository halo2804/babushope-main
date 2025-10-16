import * as React from "react"
import Svg, { Defs, G, Path } from "react-native-svg"
function SvgIconRefresh({color,size}) {
  return (
    <Svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 41.724 41.724"
    >
      <Defs></Defs>
      <G filter="url(#prefix__a)">
        <Path
          data-name="loop"
          d="M23.827 17.862v2.965h3.513l-3.982 3.982a6.813 6.813 0 01-9.416 0L11.844 26.9a9.619 9.619 0 0013.611 0l4.3-4.3v4.155h2.965v-8.9zM17.9 14.9h-3.516l3.982-3.986a6.813 6.813 0 019.416 0l2.1-2.094a9.62 9.62 0 00-13.611 0l-4.3 4.3V8.965H9v8.9h8.9z"
          fill={color}
        />
      </G>
    </Svg>
  )
  
}

export default SvgIconRefresh
