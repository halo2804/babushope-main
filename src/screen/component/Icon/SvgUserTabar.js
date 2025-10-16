import * as React from "react"
import Svg, { Path } from "react-native-svg"
function SvgUserTabar({color}) {
  return (
    <Svg
      xmlns="http://www.w3.org/2000/svg"
      width={20.461}
      height={18.999}
      viewBox="0 0 20.461 18.999"
    >
      <Path
        d="M11.692 13.213v-1.205a6.528 6.528 0 002.923-5.431c0-3.633 0-6.577-4.384-6.577S5.846 2.944 5.846 6.577a6.527 6.527 0 002.923 5.431v1.205C3.812 13.618 0 16.054 0 18.999h20.461c0-2.945-3.812-5.381-8.769-5.786z"
        fill={typeof color != "undefined" ? color : "#2b579a"}
      />
    </Svg>
  )
}

export default SvgUserTabar
