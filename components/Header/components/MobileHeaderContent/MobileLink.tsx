'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

import type { NavItem } from '../../constants/constants'

type MobileLinkProps = {
	callback: () => void
	link: NavItem
	passDownHash?: string | null
}

export const MobileLink = ({
	link,
	callback,
	passDownHash = 'heading'
}: MobileLinkProps) => {
	const pathname = usePathname()
	const updatedPathname = `${pathname}#heading`

	const isCurrentActive =
		updatedPathname === link.href || updatedPathname.startsWith(`${link.href}`)

	return (
		<Link
			href={`${link.href}${passDownHash ? `#${passDownHash}` : ''}`}
			className={`w-full justify-start px-4 py-3 uppercase font-bold  cursor-pointer transition-all duration-50 ${isCurrentActive ? 'text-hover' : 'text-white/90'}`}
			onClick={callback}
		>
			<span
				className={`relative ${isCurrentActive ? 'after:absolute after:h-0.75 rounded-sm after:-bottom-1.5 after:left-0 after:w-full after:bg-hover' : ''}`}
			>
				{link.text}
			</span>
		</Link>
	)
}
