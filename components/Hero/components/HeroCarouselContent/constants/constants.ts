export const POSITION_VARIANTS = {
	top: {
		start:
			'opacity-0 top-[15%] left-1/2 md:top-[17.5%] md:left-1/2 2xl:top-[27.5%] 2xl:left-1/2',
		end: 'opacity-100 top-[22.5%] left-1/2 md:top-[17.5%] md:left-13/200 2xl:top-[27.5%] 2xl:left-3/25',
		duration: 'duration-1000'
	},
	middle: {
		start:
			'opacity-0 top-[60%] left-1/2 md:top-[46.5%] md:left-1/2 2xl:top-[55%] 2xl:left-1/2',
		end: 'opacity-100 top-[45%] left-1/2 md:top-[46.5%] md:left-13/200 2xl:top-[55%] 2xl:left-3/25',
		duration: 'duration-1300'
	},
	end: {
		start: 'opacity-0 top-[72%] left-1/2 md:top-[65.5%] md:left-[60%] 2xl:top-[70%]',
		end: 'opacity-100 top-[65.5%] left-1/2 md:top-[65.5%] md:left-13/200 2xl:top-[70%] 2xl:left-3/25',
		duration: 'duration-1600'
	}
}

export const TEXT_VARIANTS = {
	main: 'text-white',
	other: 'text-hero-highlight'
}
