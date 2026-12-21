'use client'

import { LinksWithIconsWrapper } from '@/components'
import { NAV_SOCIALS_DESKTOP } from '@/constants/constants'

import { DesktopNavbarContent } from './DesktopNavbarContent'
import { useSubNavbarHandlers } from '../../context'

export const DesktopNavbar = () => {
	const { handleAnimationCloseTrigger } = useSubNavbarHandlers()

	return (
		<nav
			aria-label="Fő navigáció - asztali PC"
			className="hidden lg:flex justify-center items-center gap-8.5"
			onPointerLeave={handleAnimationCloseTrigger}
		>
			<DesktopNavbarContent />

			<div className="flex gap-1.5 items-center justify-center *:transition-all *:hover:scale-110 *:hover:brightness-125 *:cursor-pointer">
				<LinksWithIconsWrapper links={NAV_SOCIALS_DESKTOP} size="28" />
			</div>
		</nav>
	)
}
