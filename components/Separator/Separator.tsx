//TODO: Update the component to handle vertical positioning

type SeparatorProps = {
	type: 'navbar-mobile' | 'underline' | 'vertical'
}

type SeparatorTypes = SeparatorProps['type']

const SeparatorDivClassNames: { [key in SeparatorTypes]: string } = {
	'navbar-mobile':
		'relative w-full h-fit flex justify-center before:absolute before:z-1 before:bg-white/25 before:-translate-y-1/2 before:h-0.5 before:w-3/8 before:rounded-sm before:top-1/2 before:left-4 after:absolute after:z-1 after:bg-white/25 after:-translate-y-1/2 after:h-0.5 after:w-3/8 after:rounded-sm after:top-1/2 after:right-4',
	underline: 'h-fit flex items-center justify-center gap-2.5 lg:justify-start',
	vertical: 'w-full h-fit flex'
}

export const Separator = ({ type }: SeparatorProps) => {
	const selectedWrapperType = SeparatorDivClassNames[type]

	return (
		<div className={`${selectedWrapperType}`}>
			<span className="h-2 w-2 rotate-45 bg-hover" />
			{type !== 'navbar-mobile' && (
				<span className="min-w-150px w-[20vw] h-0.5 rounded-sm bg-white/20 lg:left-3.5 lg:w-1/8" />
			)}
		</div>
	)
}
