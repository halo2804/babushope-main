import * as React from "react"
import Svg, { Defs, G, Path } from "react-native-svg"
function SvgIconPlus({color,size}) {
  return (
    <Svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 50 50"
  >
    <Defs></Defs>
    <G filter="url(#prefix__a)">
      <Path
        data-name="plus-alt"
        d="M25 6a16 16 0 1016 16A16 16 0 0025 6zm8 18h-6v6h-4v-6h-6v-4h6v-6h4v6h6z"
        fill={color}
      />
    </G>
  </Svg>
  )
  
}

export default SvgIconPlus
