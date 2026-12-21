import type { JSX } from 'react'

import type { IconType } from 'react-icons'
import { AiFillTikTok } from 'react-icons/ai'
import { FaTelegramPlane } from 'react-icons/fa'
import { FaPhoneSquareAlt } from 'react-icons/fa'
import { FaArrowUp } from 'react-icons/fa'
import { FaHome } from 'react-icons/fa'
import { FaChevronLeft } from 'react-icons/fa'
import { FaChevronRight } from 'react-icons/fa'
import { FaChevronDown } from 'react-icons/fa'
import { RiFacebookBoxFill } from 'react-icons/ri'
import { TbBrandYoutubeFilled } from 'react-icons/tb'

import type { IconNames } from '@/types/types'

const GenerateIcons = (
	variant: IconNames,
	size?: number,
	color?: string
): JSX.Element => {
	const Icon: { [key in IconNames]: IconType } = {
		facebook: RiFacebookBoxFill,
		youtube: TbBrandYoutubeFilled,
		message: FaTelegramPlane,
		telephone: FaPhoneSquareAlt,
		tiktok: AiFillTikTok,
		arrowUp: FaArrowUp,
		home: FaHome,
		chevronLeft: FaChevronLeft,
		chevronDown: FaChevronDown,
		chevronRight: FaChevronRight
	}

	const SelectedElement = Icon[variant]

	return (
		<SelectedElement
			key={`icon-variant-react-icon-${variant}-color-${color}-${size}`}
			color={color}
			size={size}
		/>
	)
}

type IconProps = {
	variants: IconNames[] | IconNames
	color?: string
	size?: number
}

export const Icons = ({ variants, color, size }: IconProps) => {
	if (Array.isArray(variants)) {
		return variants.map((icon) => GenerateIcons(icon, size, color))
	}

	return GenerateIcons(variants, size, color)
}
