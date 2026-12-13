import Image from 'next/image'

import Logo2 from '@/public/logo2.png'

import { DesktopHeaderContent, MobileHeaderContent } from './components'

export default function Header() {
	return (
		<header className="fixed z-10 top-0 left-0 w-screen flex items-center justify-between bg-white/93 h-[2.12rem] pr-4.5 pl-3.5 pt-0.5 pb-0.5 shadow-md/16 shadow-black border-green-500 xl:h-18.5 xl:pl-6 xl:pr-9.5">
			<Image
				src={Logo2}
				alt="logo"
				role="banner"
				className="block w-24 object-contain select-none xl:w-50 xl:pt-1 xl:mb-1"
				loading="eager"
				preload
			/>
			<MobileHeaderContent />
			<DesktopHeaderContent />
		</header>
	)
}
