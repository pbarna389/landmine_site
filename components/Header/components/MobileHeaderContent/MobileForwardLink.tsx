'use client'

import { Icons } from '@/components/Icons'

import type { NavItem } from '../../constants/constants'
import { useSubNavbarHandlers } from '../../context'

export const MobileSubRouteForward = ({
	link,
	currentLength,
	setCurrentRoutes
}: {
	currentLength: number
	link: NavItem
	setCurrentRoutes: React.Dispatch<React.SetStateAction<NavItem[][]>>
}) => {
	const { handlePointerEnter } = useSubNavbarHandlers()

	const handlePointerDown = () => {
		handlePointerEnter(link.text, currentLength - 1, 0, `${link.href}`)

		if (!link.content) return

		setCurrentRoutes((prev) => [
			...prev,
			link.content!.filter(
				(content) => content.enabled === true && content.navContentEnabled === true
			)
		])
	}

	return (
		<button
			type="button"
			aria-label="mobil szubkategória választó"
			className="absolute right-0 p-2 h-full flex items-center"
			onClick={handlePointerDown}
		>
			<Icons variants={'chevronRight'} />
		</button>
	)
}
