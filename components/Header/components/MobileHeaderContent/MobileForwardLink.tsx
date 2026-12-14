'use client'

import { Icons } from '@/components/Icons'

import type { NavItem } from '../../constants/constants'
import { useSubNavbarHandlers } from '../../context'

export const MobileSubRouteForward = ({ link }: { link: NavItem }) => {
	const { handlePointerEnter } = useSubNavbarHandlers()

	return (
		<button
			type="button"
			aria-label="mobil szubkategória választó"
			className="outline outline-emerald-500 p-2 h-full flex items-center absolute -translate-y-1/2 top-1/2 right-0"
			onPointerDown={() => handlePointerEnter(link.text, 0, 0, link.href)}
		>
			<Icons variants={'chevronRight'} />
		</button>
	)
}
