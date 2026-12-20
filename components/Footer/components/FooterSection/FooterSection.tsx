type FooterSectionProps = React.PropsWithChildren & {
	type?: 'form'
}

export const FooterSection = ({ children, type }: FooterSectionProps) => {
	return (
		<section
			className={`basis-3/11 relative flex flex-col items-center w-full text-center space-y-10 lg:min-h-160 lg:block lg:text-left lg:space-y-7.5 lg:pt-5 ${type === 'form' ? 'order-first lg:order-0' : ''}`}
		>
			{children}
		</section>
	)
}
