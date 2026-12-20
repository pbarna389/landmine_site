import { NAV_ELEMENTS } from '@/components/Header/constants'

import { FooterNavLink } from './FooterNavLink'

export const FooterNavigation = () => {
	const enabledNavigationElements = NAV_ELEMENTS.reduce<{ href: string; text: string }[]>(
		(arr, curr) => {
			if (!curr.enabled) return arr

			const newElement = { href: curr.href, text: curr.text }

			arr.push(newElement)

			return arr
		},
		[]
	)

	return (
		<nav
			aria-label="lábléc navigációs menü"
			className="grid grid-cols-2 w-full gap-x-4 gap-y-4"
		>
			{enabledNavigationElements.map((navPoint) => (
				<FooterNavLink
					key={`footer-navbar-${navPoint.text}-${navPoint.href}`}
					link={navPoint}
				/>
			))}
		</nav>
	)
}
