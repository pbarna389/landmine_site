'use client'

import Image from 'next/image'

import Logo1 from '@/public/logo3.png'

import { Separator } from '@/components/Separator'
import { useResizedContentOffset } from '@/hooks/useResizedContentOffset'

import { MobileIcons } from './MobileIcons'
import { MobileRoutes } from './MobileRoutes'
import { useSubNavbarState } from '../../context'

export const MobileNavbarContent = () => {
	const {
		state: { isSidebarOpen },
		animationState: { status }
	} = useSubNavbarState()

	const {
		ref,
		contentHeight: { value }
	} = useResizedContentOffset<HTMLUListElement>(true)

	return (
		<nav
			aria-label="Fő navigáció - mobil"
			className={`fixed z-2 flex flex-col overflow-y-auto overflow-x-hidden min-h-0 items-center border-l-2 border-t-0 border-b border-hero-highlight/40 top-8 bottom-0 right-0 bg-black/80 backdrop-blur-sm backdrop-black/25 origin-right transition duration-300 opacity-97 *:brightness-115 ${isSidebarOpen ? 'scale-x-100' : 'scale-x-0'}`}
		>
			<div
				className="w-full duration-150 transition-[height,width]"
				style={{ height: value }}
			>
				<ul
					ref={ref}
					className={`flex flex-col w-full font-montserrat tracking-[1.8px] transition duration-250 ${status === 'enter' || status === 'change-out' ? 'opacity-0' : 'opacity-100'}`}
				>
					<MobileRoutes key={isSidebarOpen ? 'open' : 'closed'} />
				</ul>
			</div>
			<div className="flex flex-col items-center gap-2.5 m-2 ml-0 mr-0 p-2 pl-8 pr-8">
				<div
					role="img"
					aria-label="Landmine Gitároktatás"
					className="min-w-50 max-w-55 aspect-500/157 mask-[url(/logo3.svg)] mask-contain mask-center mask-no-repeat py-5 bg-hover block object-contain select-none xl:w-50 xl:pt-1 xl:mb-1"
				/>
				<Separator type="navbar-mobile" />
			</div>
			<div className="flex flex-col w-full justify-center items-center ">
				<MobileIcons />
			</div>
		</nav>
	)
}
