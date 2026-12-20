//TODO: Update the component to handle different positions
export const Separator = () => {
	return (
		<div className="relative w-full h-fit flex justify-center before:absolute before:z-1 before:bg-white/25 before:-translate-y-1/2 before:h-0.5 before:w-3/8 before:rounded-sm before:top-1/2 before:left-4 after:absolute after:z-1 after:bg-white/25 after:-translate-y-1/2 after:h-0.5 after:w-3/8 after:rounded-sm after:top-1/2 after:right-4 ">
			<span className="h-3 w-3 rotate-45 bg-hover" />
		</div>
	)
}
