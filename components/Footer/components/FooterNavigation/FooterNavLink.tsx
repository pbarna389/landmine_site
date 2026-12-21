'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

import { ENABLED_NAVIGATION_POINTS } from '@/components/Header/constants/constants'
import { NAVIGATION_HEADING_ID_REFERENCE } from '@/constants/constants'

type FooterNavLinkProps = {
	link: { href: string; text: string }
}

export const FooterNavLink = ({ link }: FooterNavLinkProps) => {
	const pathname = usePathname()

	const isCurrentActive = pathname === link.href || pathname.startsWith(`${link.href}`)

	const createdHash = ENABLED_NAVIGATION_POINTS.includes(link.href)
		? NAVIGATION_HEADING_ID_REFERENCE
		: null

	return (
		<Link
			href={`${link.href}${createdHash ? `#${createdHash}` : ''}`}
			className={`relative z-3 w-20 sm:w-full lg:w-20 lg:overflow-hidden lg:text-ellipsis xl:text-normal xl:w-full select-none font-montserrat uppercase flex items-center justify-center lg:items-start lg:justify-start gap-0.5 text-[16.4px] font-bold tracking-[2px] h-full transition-all duration-300 cursor-pointer hover:text-hover active:text-hover after:absolute after:content-[''] after:w-full after:scale-x-0 after:origin-right after:h-0.5 after:bottom-0 after:left-0 after:transition-transform after:bg-hover hover:after:w-full hover:after:scale-x-100 hover:scale-101 hover:after:origin-left active:after:scale-x-100 active:after:w-full active:after:origin-left ${isCurrentActive ? 'text-hover after:scale-x-100' : 'text-white/95'}`}
		>
			<span className="min-w-0 truncate xl:whitespace-normal xl:overflow-visible xl:text-clip">
				{link.text}
			</span>
		</Link>
	)
}
