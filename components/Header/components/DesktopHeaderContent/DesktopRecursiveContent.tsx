'use client'

import Link from 'next/link'

import type { NavItem } from '../../constants/constants'
import { useSubNavbarHandlers, useSubNavbarState } from '../../context'

type DesktopRecursiveContentProps = {
	recursionLayer: number
	subChild: NavItem | NavItem[] | undefined
	createdHash?: string | null
}

// TODO: Finish the design of the blocks

export const DesktopRecursiveContent = ({
	subChild,
	recursionLayer,
	createdHash
}: DesktopRecursiveContentProps) => {
	const {
		state: { selectedRoute },
		animationState
	} = useSubNavbarState()

	const parent = selectedRoute?.[recursionLayer - 1]

	const { handleSubRouteEnter, handleAnimationCloseTrigger } = useSubNavbarHandlers()

	const shouldAnimate = recursionLayer >= (animationState.layer ?? 1)

	const isFadingOut = shouldAnimate && animationState.status === 'change-out'

	const isFadingIn = shouldAnimate && animationState.status === 'change-in'

	if (!subChild || !parent) {
		return null
	}

	if (!Array.isArray(subChild)) {
		if (!subChild.enabled || (subChild.enabled && !subChild.navContentEnabled)) return

		return (
			<>
				<Link
					href={`${parent.routeHref}${subChild.href}${createdHash ? `#${createdHash}` : ''}`}
					className="flex gap-2 flex-col"
					aria-label={`navigációs al-link, szint: ${recursionLayer}, cél: ${subChild.text}`}
					onPointerEnter={() =>
						handleSubRouteEnter(subChild.text, recursionLayer, 0, subChild.href)
					}
					onFocus={() => handleSubRouteEnter(subChild.text, recursionLayer, 0, subChild.href)}
					onClick={handleAnimationCloseTrigger}
				>
					<span>{subChild.text}</span>
				</Link>

				{subChild.content && (
					<DesktopRecursiveContent
						recursionLayer={recursionLayer + 1}
						createdHash={createdHash}
						subChild={subChild.content}
					/>
				)}
			</>
		)
	}

	const selectedElement = parent.selectedChild ?? 0
	const filteredChild = subChild.filter(
		(child) => child.enabled === true && child.navContentEnabled === true
	)

	if (filteredChild.length === 0) return null

	const selectedContent = filteredChild[selectedElement]?.content

	return (
		<>
			<div
				className={`flex gap-x-[5vw] gap-y-5 flex-wrap w-full border-b border-b-white-500 p-6 pl-0 pr-0 items-stretch s- justify-center transition-opacity duration-300 starting:opacity-0 opacity-100`}
			>
				{filteredChild.map((child, idx) => {
					const routeIncluded = selectedRoute.some((route) =>
						route.routeHref.includes(child.href)
					)

					return (
						<Link
							className={`relative z-3 w-[15vw] truncate text-center font-montserrat uppercase gap-0.5 text-[14px] font-bold tracking-[2px] h-full transition-all duration-300 cursor-pointer hover:text-hover active:text-hover after:absolute after:content-[''] after:w-full after:scale-x-0 after:origin-right after:h-0.5 after:bottom-0 after:left-0 after:transition-transform after:bg-hover hover:after:w-full hover:after:scale-x-100 hover:after:origin-left active:after:scale-x-100 active:after:w-full active:after:origin-left ${routeIncluded ? 'scale-105 after:scale-x-100 text-hover brightness-125' : 'text-white'} ${isFadingOut ? 'opacity-0' : 'opacity-100'} ${isFadingIn ? 'starting:opacity-0' : ''}`}
							href={`${parent.routeHref}${child.href}${createdHash ? `#${createdHash}` : ''}`}
							aria-label={`navigációs al-link, szint: ${recursionLayer}, cél: ${child.text}`}
							key={`navbar-recursive-array-child-${child.text}`}
							onPointerEnter={() =>
								handleSubRouteEnter(child.text, recursionLayer, idx, child.href)
							}
							onFocus={() => handleSubRouteEnter(child.text, recursionLayer, idx, child.href)}
							onClick={handleAnimationCloseTrigger}
						>
							<span>{child.text}</span>
						</Link>
					)
				})}
			</div>
			{selectedContent && (
				<DesktopRecursiveContent
					recursionLayer={recursionLayer + 1}
					createdHash={createdHash}
					subChild={selectedContent}
				/>
			)}
		</>
	)
}
