import { DesktopHeaderContent, MobileHeaderContent } from './components'

export default function Header() {
	return (
		<header className="fixed z-10 top-0 left-0 w-screen flex items-center justify-between bg-white/93 h-[2.12rem] pr-4.5 pl-3.5 pt-0.5 pb-0.5 shadow-md/16 shadow-black border-green-500 xl:h-18.5 xl:pl-6 xl:pr-9.5">
			<div
				role="img"
				aria-label="Landmine Gitároktatás"
				className="w-28 aspect-500/157 mask-[url(/logo2.svg)] mask-contain mask-center mask-no-repeat bg-hover block object-contain select-none xl:w-50 xl:pt-1 xl:mb-1"
			/>
			<MobileHeaderContent />
			<DesktopHeaderContent />
		</header>
	)
}
