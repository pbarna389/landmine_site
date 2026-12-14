'use client'

import { Icons } from '@/components/Icons'

import type { NavItem } from '../../constants/constants'
import { useSubNavbarHandlers } from '../../context'

export const MobileSubRouteForward = ({
	link,
	setCurrentRoutes
}: {
	link: NavItem
	setCurrentRoutes: React.Dispatch<React.SetStateAction<NavItem[]>>
}) => {
	const { handlePointerEnter } = useSubNavbarHandlers()

	const handlePointerDown = () => {
		handlePointerEnter(link.text, 0, 0, link.href)

		if (link.content)
			setCurrentRoutes(
				link.content.filter(
					(content) => content.enabled === true && content.navContentEnabled === true
				)
			)
	}

	return (
		<button
			type="button"
			aria-label="mobil szubkategória választó"
			className="outline outline-emerald-500 p-2 h-full flex items-center"
			onClick={handlePointerDown}
		>
			<Icons variants={'chevronRight'} />
		</button>
	)
}
