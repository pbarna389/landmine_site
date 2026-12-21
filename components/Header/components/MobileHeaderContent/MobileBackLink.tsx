'use client'

import { Icons } from '@/components/Icons'

import { useSubNavbarState } from '../../context'

export const MobileBackLink = ({ callback }: { callback: () => void }) => {
	const {
		state: { selectedRoute }
	} = useSubNavbarState()

	const prevRouteName = selectedRoute?.at(-1)?.routeName

	return (
		<li className="basic route font-montserrat bg-white/10 link w-full px-5 py-4 flex justify-between items-center border-b border-hover/60 font-bold text-[11px] tracking-[1.6px] text-hover text-center uppercase">
			<button
				type="button"
				aria-label="vissza az előző mobil navigációs menühöz"
				className="w-full h-full flex items-center gap-3 uppercase *:fill-hover"
				onClick={callback}
			>
				<Icons variants={'chevronLeft'} color={'#FFF'} />
				<span>Vissza</span>
			</button>
			<span className="text-white/60">{prevRouteName}</span>
		</li>
	)
}
