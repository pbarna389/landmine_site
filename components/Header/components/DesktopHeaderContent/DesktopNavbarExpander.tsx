'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

import { Icons } from '@/components'
import { NAVIGATION_HEADING_ID_REFERENCE } from '@/constants/constants'

import { DesktopRecursiveContent } from './DesktopRecursiveContent'
import { ENABLED_NAVIGATION_POINTS, type NavItem } from '../../constants/constants'
import { useSubNavbarHandlers, useSubNavbarState } from '../../context'

type DesktopNavbarExpanderProps = {
	link: NavItem
}

// TODO: HANDLE THE KEYBOARD USAGE

export const DesktopNavbarExpander = ({ link }: DesktopNavbarExpanderProps) => {
	const pathname = usePathname()

	const { handlePointerEnter, handleAnimationCloseTrigger } = useSubNavbarHandlers()
	const { state, animationState } = useSubNavbarState()

	const isCurrentActive = pathname === link.href || pathname.startsWith(`${link.href}`)

	const thisRouteCurrentlySelected = state.selectedRoute?.[0].routeName === link.text

	const createdHash = ENABLED_NAVIGATION_POINTS.includes(link.href)
		? NAVIGATION_HEADING_ID_REFERENCE
		: null

	return (
		<>
			<Link
				href={`${link.href}${createdHash ? `#${createdHash}` : ''}`}
				onPointerEnter={() => handlePointerEnter(link.text, 0, 0, link.href)}
				onFocus={() => handlePointerEnter(link.text, 0, 0, link.href)}
				onClick={handleAnimationCloseTrigger}
				className={`relative z-3 font-montserrat uppercase border-none hover:bg-transparent flex items-center justify-center gap-0.5 p- text-[16.4px] font-bold tracking-[2px] h-full text-base transition-all duration-300 cursor-pointer hover:text-hover focus:text-hover after:absolute after:content-[''] after:w-full after:scale-x-0 after:origin-right after:h-0.5 after:bottom-0 after:left-0 after:transition-transform after:bg-hover hover:after:w-full hover:after:scale-x-100 hover:after:origin-left active:after:scale-x-100 active:after:w-full active:after:origin-left  ${thisRouteCurrentlySelected ? 'text-red-500 hover:text-red-700 focus:text-red-700 after:bg-red-700' : ''} ${isCurrentActive ? 'scale-105 text-hover after:scale-x-100' : ''}`}
				key={`navbar-desktop-link-${link.text}`}
			>
				{link.text}
				<Icons iconVars={'chevronDown'} />
			</Link>
			{state.isOpen && thisRouteCurrentlySelected && (
				<>
					<div
						className={`bg-black/75 absolute z-2 top-[3.22rem] left-0 w-full opacity-0 flex flex-col items-center justify-center text-white before:absolute before:w-screen before:-top-4 before:h-5 before:left-0 duration-300 origin-top ${animationState.status === 'change-out' || animationState.status === 'change-in' ? 'duration-150' : 'duration-300'} ${animationState.status === 'leave' || animationState.status === 'change-out' ? 'opacity-0' : 'opacity-100'} ${animationState.status === 'enter' || animationState.status === 'change-in' ? 'starting:opacity-0' : ''}`}
					>
						<DesktopRecursiveContent
							recursionLayer={1}
							subChild={link.content}
							createdHash={createdHash}
						/>
					</div>
				</>
			)}
		</>
	)
}
