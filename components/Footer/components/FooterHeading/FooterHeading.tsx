import { Separator } from '@/components'

export const FooterHeading = ({ children }: React.PropsWithChildren) => {
	return (
		<h3 className="text-center flex flex-col items-center justify-center gap-8.5 text-[22px] tracking-[2px] font-montserrat uppercase font-bold text-hover lg:block lg:text-left">
			<Separator type="underline" />
			{children}
		</h3>
	)
}
