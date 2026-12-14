'use client'

import { MobileLink } from './MobileLink'
import { NAV_ELEMENTS } from '../../constants'
import type { NavItem } from '../../constants/constants'
import { useSubNavbarHandlers, useSubNavbarState } from '../../context'

type MobileRoutesProps = {
	content?: NavItem[]
	passDownHash?: string | null
	recursionLayer?: number
}

export const MobileRoutes = ({
	content,
	recursionLayer,
	passDownHash
}: MobileRoutesProps) => {
	const { handleOutsideClick } = useSubNavbarHandlers()
	const { state } = useSubNavbarState()

	const enabledElements = NAV_ELEMENTS.filter((element) => element.enabled === true)

	const routes = content ? content : enabledElements

	return routes.map((link) => {
		const parent =
			state.selectedRoute && recursionLayer
				? state.selectedRoute[recursionLayer - 1]
				: { routeHref: '' }
		const newHref = `${parent.routeHref}${link.href}#heading`

		const updatedLink = { ...link, href: newHref }

		return (
			<li
				className="basic route link w-full flex bg-header-mobile-bg border border-header-mobile-border"
				key={`mobile-navbar-link-${updatedLink.text}`}
			>
				<MobileLink
					link={updatedLink}
					callback={handleOutsideClick}
					passDownHash={passDownHash}
				/>
			</li>
		)
	})
}
