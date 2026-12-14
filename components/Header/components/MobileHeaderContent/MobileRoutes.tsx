'use client'

import { useState } from 'react'

import { MobileSubRouteForward } from './MobileForwardLink'
import { MobileLink } from './MobileLink'
import { NAV_ELEMENTS } from '../../constants'
import type { NavItem } from '../../constants/constants'
import { useSubNavbarHandlers, useSubNavbarState } from '../../context'

type MobileRoutesProps = {
	passDownHash?: string | null
}

export const MobileRoutes = ({ passDownHash }: MobileRoutesProps) => {
	const [currentRoutes, setCurrentRoutes] = useState<NavItem[]>(
		NAV_ELEMENTS.filter((element) => element.enabled && element.navContentEnabled)
	)

	const { handleOutsideClick } = useSubNavbarHandlers()
	const { state } = useSubNavbarState()

	return currentRoutes.map((link) => {
		const parent = state.selectedRoute ? state.selectedRoute.at(-1) : { routeHref: '' }
		const newHref = `${parent?.routeHref}${link.href}#heading`

		const updatedLink = { ...link, href: newHref }

		return (
			<li
				className="relative w-full flex items-center justify-between bg-header-mobile-bg border border-header-mobile-border"
				key={`mobile-navbar-link-${updatedLink.text}`}
			>
				<MobileLink
					link={updatedLink}
					callback={handleOutsideClick}
					passDownHash={passDownHash}
				/>
				{updatedLink.content &&
					updatedLink.enabled === true &&
					updatedLink.navContentEnabled === true && (
						<MobileSubRouteForward link={link} setCurrentRoutes={setCurrentRoutes} />
					)}
			</li>
		)
	})
}
