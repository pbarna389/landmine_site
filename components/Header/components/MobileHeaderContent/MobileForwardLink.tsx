'use client'

import { usePathname } from 'next/navigation'

import { Icons } from '@/components/Icons'

import type { NavItem } from '../../constants/constants'
import { useSubNavbarHandlers } from '../../context'

export const MobileSubRouteForward = ({
	link,
	fullPath,
	currentLength,
	setCurrentRoutes
}: {
	currentLength: number
	fullPath: string
	link: NavItem
	setCurrentRoutes: React.Dispatch<React.SetStateAction<NavItem[][]>>
}) => {
	const { handleSubRouteEnter } = useSubNavbarHandlers()

	const pathname = usePathname()
	const updatedPathname = `${pathname}#heading`

	const isCurrentActive =
		updatedPathname === fullPath || updatedPathname.startsWith(`${fullPath}`)

	const handleClick = () => {
		if (!link.content) return

		const updateElement = () =>
			setCurrentRoutes((prev) => [
				...prev,
				link.content!.filter(
					(content) => content.enabled === true && content.navContentEnabled === true
				)
			])

		handleSubRouteEnter(link.text, currentLength - 1, 0, `${link.href}`, updateElement)
	}

	return (
		<button
			type="button"
			aria-label="mobil szubkategória választó"
			className={`h-full flex items-center ${isCurrentActive ? '*:fill-hover' : ''}`}
			onClick={handleClick}
		>
			<Icons variants={'chevronRight'} color={'#FFF'} />
		</button>
	)
}
