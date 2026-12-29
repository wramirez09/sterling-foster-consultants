import {
  ArrowLeft, ArrowRight, ChevronDown, ChevronLeft, ChevronRight, ChevronUp, CircleCheck,
  Clock, Mail, MapPin, Navigation, Phone, PhoneCall, X,
} from 'lucide-react'

const icons = {
  'arrow-left': ArrowLeft,
  'arrow-right': ArrowRight,
  'chevron-down': ChevronDown,
  'chevron-left': ChevronLeft,
  'chevron-right': ChevronRight,
  'chevron-up': ChevronUp,
  check: CircleCheck,
  clock: Clock,
  mail: Mail,
  pin: MapPin,
  send: Navigation,
  phone: Phone,
  'phone-call': PhoneCall,
  close: X,
}

export type IconName = keyof typeof icons

/**
 * The theme styles icons through `i` selectors (colour, size, padding), so the
 * SVG is wrapped in an <i> and sized in em to inherit them.
 */
export function Icon({ name }: { name: IconName }) {
  const Svg = icons[name]
  return (
    <i className="glyph" aria-hidden="true">
      <Svg strokeWidth={2.25} />
    </i>
  )
}
