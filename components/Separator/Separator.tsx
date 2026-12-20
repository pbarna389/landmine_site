//TODO: Update the component to handle different positions

type SeparatorProps = {
	type: 'navbar-mobile' | 'underline' | 'vertical'
}

type SeparatorTypes = SeparatorProps['type']

const SeparatorClassNames: { [key in SeparatorTypes]: string } = {
	'navbar-mobile':
		'relative w-full h-fit flex justify-center before:absolute before:z-1 before:bg-white/25 before:-translate-y-1/2 before:h-0.5 before:w-3/8 before:rounded-sm before:top-1/2 before:left-4 after:absolute after:z-1 after:bg-white/25 after:-translate-y-1/2 after:h-0.5 after:w-3/8 after:rounded-sm after:top-1/2 after:right-4',
	underline:
		'w-full h-fit flex absolute -bottom-3 left-0.5 after:absolute after:z-1 after:-translate-y-1/2 after:top-1/2 after:left-3.5 after:w-1/8 after:h-0.5 after:rounded-sm after:bg-white/20',
	vertical: 'w-full h-fit flex'
}

export const Separator = ({ type }: SeparatorProps) => {
	const SelectedTypeWrapperType = SeparatorClassNames[type]

	return (
		<div className={`${SelectedTypeWrapperType}`}>
			<span className="h-2 w-2 rotate-45 bg-hover" />
		</div>
	)
}
