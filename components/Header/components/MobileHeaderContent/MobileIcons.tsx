import Link from 'next/link'

import { IconContext } from 'react-icons'

import { Icons } from '@/components/Icons'

import { NAV_ICONS_MOBILE } from '../../constants'

export const MobileIcons = () => {
	return (
		<IconContext value={{ size: '28' }}>
			{NAV_ICONS_MOBILE.map((link) => (
				<Link
					href={link.href}
					target="_blank"
					className="top-0 font-raleway font-semibold px-4 py-3  text-black capitalize border-t last:border-b border-white/25 w-full cursor-pointer *:transition-all *:duration-50 *:active:scale-110 *:active:brightness-125"
					key={`nav-mobile-community-links-${link.site}`}
				>
					<span className="flex w-full justify-start text-white gap-1.5 pl-6 items-center">
						<Icons
							variants={link.site}
							color={link.site === 'tiktok' ? link.alternativeColor : link.color}
						/>
						{link.site}
					</span>
				</Link>
			))}
		</IconContext>
	)
}
