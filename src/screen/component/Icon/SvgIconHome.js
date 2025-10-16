import * as React from "react"
import Svg, { Path } from "react-native-svg"
function SvgIconHome({color}) {
  return (
    <Svg
      xmlns="http://www.w3.org/2000/svg"
      width={25.525}
      height={25.525}
      viewBox="0 0 25.525 25.525"
    >
      <Path
        d="M12.763 0L0 12.763h3.191v12.762h19.144V12.763h3.191zm6.381 22.335h-4.786v-4.786h-3.191v4.786H6.381V10.893l6.381-4.512 6.381 4.512z"
        fill={typeof color!="undefined"?color:"#2b579a"}
      />
    </Svg>
  )
  
}

export default SvgIconHome
