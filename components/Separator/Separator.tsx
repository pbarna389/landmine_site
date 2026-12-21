//TODO: Update the component to handle vertical positioning

type SeparatorProps = {
	type: 'navbar-mobile' | 'underline' | 'vertical'
}

type SeparatorTypes = SeparatorProps['type']

const SeparatorDivClassNames: { [key in SeparatorTypes]: string } = {
	'navbar-mobile':
		'relative w-full h-fit flex justify-center before:absolute before:z-1 before:bg-white/25 before:-translate-y-1/2 before:h-0.5 before:w-13/32 before:rounded-sm before:top-1/2 before:left-2 after:absolute after:z-1 after:bg-white/25 after:-translate-y-1/2 after:h-0.5 after:w-13/32 after:rounded-sm after:top-1/2 after:right-2',
	underline:
		'hidden lg:h-fit lg:flex lg:items-center lg:justify-start lg:gap-2.5 lg:mt-2.5',
	vertical:
		'flex items-center gap-2.5 w-1/4 pt-7.5 lg:items-start lg:absolute lg:top-0 lg:-right-8 lg:w-fit lg:h-full'
}

const SeparatorLineClassNames: { [key in SeparatorTypes]: string } = {
	'navbar-mobile': '',
	underline: 'lg:min-w-150px lg:h-0.5 lg:rounded-sm bg-white/20 lg:left-3.5 lg:w-1/8',
	vertical:
		'h-0.5 w-full bg-white/25 lg:absolute lg:top-0 lg:left-0 lg:w-0.5 lg:h-full lg:-translate-x-1/2 lg:top-12 lg:left-1/2'
}

export const Separator = ({ type }: SeparatorProps) => {
	const selectedWrapperType = SeparatorDivClassNames[type]
	const selectedLineType = SeparatorLineClassNames[type]

	return (
		<div className={`${selectedWrapperType}`}>
			<span className="h-2 w-2 rotate-45 bg-hover" />
			{type !== 'navbar-mobile' && <span className={selectedLineType} />}
		</div>
	)
}
