import { Separator } from '@/components'

type FooterHeadingProps = React.PropsWithChildren & {
	className?: string
}

export const FooterHeading = ({ children, className }: FooterHeadingProps) => {
	return (
		<div>
			<h3
				className={`text-center select-none flex flex-col items-center justify-center gap-10 text-[22px] tracking-[2px] font-montserrat uppercase font-bold text-hover lg:block lg:text-left ${className}`}
			>
				{children}
			</h3>
			<Separator type="underline" />
		</div>
	)
}
