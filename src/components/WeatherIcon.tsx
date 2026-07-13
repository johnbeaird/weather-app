import {
  Cloud,
  CloudFog,
  CloudLightning,
  CloudMoon,
  CloudRain,
  CloudSnow,
  CloudSun,
  Moon,
  Sun,
} from 'lucide-react'
import type { WeatherIconKey } from '../utils/weatherCodes'

interface Props {
  icon: WeatherIconKey
  size?: number
  className?: string
  color?: string
}

export function WeatherIcon({ icon, size = 28, className = '', color }: Props) {
  const props = { size, className, strokeWidth: 1.5, color }
  switch (icon) {
    case 'sun':
      return <Sun {...props} />
    case 'moon':
      return <Moon {...props} />
    case 'cloud-sun':
      return <CloudSun {...props} />
    case 'cloud-moon':
      return <CloudMoon {...props} />
    case 'cloud':
      return <Cloud {...props} />
    case 'fog':
      return <CloudFog {...props} />
    case 'drizzle':
    case 'rain':
      return <CloudRain {...props} />
    case 'snow':
    case 'sleet':
      return <CloudSnow {...props} />
    case 'thunder':
    case 'thunder-rain':
      return <CloudLightning {...props} />
    default:
      return <Cloud {...props} />
  }
}
