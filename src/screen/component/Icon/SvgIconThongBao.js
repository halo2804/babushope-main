import * as React from "react"
import Svg, { Path } from "react-native-svg"
function SvgIconThongBao({color}) {
  
  return (
    <Svg
      xmlns="http://www.w3.org/2000/svg"
      width={21.693}
      height={24.792}
      viewBox="0 0 21.693 24.792"
    >
      <Path
        d="M19.369 17.819H2.324L0 20.144v.775l.775.775h6.973a3.1 3.1 0 006.2 0h6.973l.775-.775v-.775zm-.775-6.2a7.746 7.746 0 00-4.649-7.1V3.1a3.1 3.1 0 00-6.2 0v1.423a7.746 7.746 0 00-4.649 7.1v5.423h15.5zM9.3 3.1a1.55 1.55 0 113.1 0z"
        fill={typeof color!="undefined"?color:"#2b579a"}
      />
    </Svg>
  )
  
}

export default SvgIconThongBao
