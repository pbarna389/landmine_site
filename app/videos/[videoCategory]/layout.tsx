import { notFound } from 'next/navigation'

import { CategoryLink } from './components'
import { RecursiveContent } from '@/components'
import {
	NAVIGATION_HEADING_ID_REFERENCE,
	NAVIGATION_NAVBAR_ID_REFERENCE
} from '@/constants/constants'

import { getVideoCategoryContent } from '../server'

export default async function VideoCategoryLayout({
	children,
	params
}: {
	children: React.ReactNode
	params: Promise<{ videoCategory: string }>
}) {
	const { videoCategory } = await params

	const data = await getVideoCategoryContent(videoCategory)

	if (!data) {
		notFound()
	}

	const {
		title: { text, subText },
		content
	} = data

	return (
		<section className="flex flex-col items-center justify-center p-16 sm:p-24 md:p-32 pl-2.5 pr-2.5 sm:pl-15 sm:pr-15 md:pl-20 md:pr-20 text-white bg-video-advert w-full *:text-white *:text-center *:font-montserrat">
			<div className="w-full text-center p-5 pt-0 space-y-5">
				<h2
					id={NAVIGATION_HEADING_ID_REFERENCE}
					className="scroll-mt-20.5 font-bold text-xl capitalize lg:text-[56px]"
				>
					{text}
				</h2>
				<div className="font-light videos-category-main-text whitespace-pre-line">
					<RecursiveContent level={0} data={subText.content} />
				</div>
			</div>
			<nav
				id={NAVIGATION_NAVBAR_ID_REFERENCE}
				className="flex scroll-mt-20.5 flex-wrap p-0 pt-5 sm:p-5 items-center justify-center gap-5"
			>
				{content.map((link) => (
					<CategoryLink key={`cat-link-${link.id}`} id={link.id} text={link.title} />
				))}
			</nav>
			{children}
		</section>
	)
}
