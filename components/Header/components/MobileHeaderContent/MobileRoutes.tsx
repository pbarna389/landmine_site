'use client'

import { MobileSubRouteForward } from './MobileForwardLink'
import { MobileLink } from './MobileLink'
import { NAV_ELEMENTS } from '../../constants'
import { useSubNavbarHandlers, useSubNavbarState } from '../../context'

type MobileRoutesProps = {
	passDownHash?: string | null
	recursionLayer?: number
}

export const MobileRoutes = ({ recursionLayer, passDownHash }: MobileRoutesProps) => {
	const { handleOutsideClick } = useSubNavbarHandlers()
	const { state } = useSubNavbarState()

	const enabledElements = NAV_ELEMENTS.filter((element) => element.enabled === true)

	const routes = enabledElements
	const currentSelectedRoute = state.selectedRoute
		? routes.filter((route) => route.href === state.selectedRoute?.at(-1)?.routeHref)
		: routes

	return currentSelectedRoute.map((link) => {
		const parent =
			state.selectedRoute && recursionLayer
				? state.selectedRoute[recursionLayer - 1]
				: { routeHref: '' }
		const newHref = `${parent.routeHref}${link.href}#heading`

		const updatedLink = { ...link, href: newHref }

		return (
			<li
				className="relative w-full flex items-center bg-header-mobile-bg border border-header-mobile-border"
				key={`mobile-navbar-link-${updatedLink.text}`}
			>
				<MobileLink
					link={updatedLink}
					callback={handleOutsideClick}
					passDownHash={passDownHash}
				/>
				{updatedLink.content &&
					updatedLink.enabled === true &&
					updatedLink.navContentEnabled === true && <MobileSubRouteForward link={link} />}
			</li>
		)
	})
}
