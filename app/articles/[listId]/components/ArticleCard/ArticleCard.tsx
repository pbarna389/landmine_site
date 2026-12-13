'use client'

import Image from 'next/image'
import Link from 'next/link'

import type { ArticleCardType } from '@/app/schemas'

import { Card } from '@/components'

type ArticleCardProps = ArticleCardType & {
	idx: number
	listId: string
}

const TAG_CONVERT: { [key: string]: string } = {
	theory: 'zeneelmélet',
	advices: 'tippek',
	facts: 'érdekességek',
	music: 'zenékről',
	philosophy: 'filozófia'
}

export const ArticleCard = ({
	id,
	title,
	date,
	tags,
	img,
	listId,
	text,
	idx
}: ArticleCardProps) => {
	return (
		<Link
			id={String(id)}
			className="cursor-pointer scroll-mt-20.5"
			href={`/articles/${listId}/${id}`}
		>
			<Card className="items-start gap-2.5 max-w-full w-full h-80 sm:h-95 2xl:h-110 rounded-xl border border-black p-0 pt-0 pr-0 pl-0 pb-2 overflow-hidden group sm:min-w-1/4 lg:w-full lg:min-h-full *:font-montserrat">
				<Card.Header
					idx={idx}
					className="relative basis-1/2 sm:basis-2/5 md:basis-1/2 h-full overflow-hidden p-0"
				>
					<Image
						src={img.src}
						alt={title}
						className="transition-['scale'] duration-150 group-hover:scale-105 object-cover cursor-pointer"
						priority
						sizes="(max-width: 800px) 50vw, (max-width: 960px) 75vw, 100vw"
						fill
					/>
				</Card.Header>
				<div className="p-5 pt-0 text-start basis-1/2 sm:basis-2/5 md:basis-1/2 overflow-hidden ">
					<h2 className="articles-post-header capitalize w-full m-0">{title}</h2>
					<p className="inline articles-post-tags text-hover m-0 p-0 h-2 *:capitalize">
						<span>
							{date} {'>'}
						</span>
						{tags.map((tag, tagIdx) => (
							<span key={`article-tag-key-${tag}`}>
								{' '}
								{TAG_CONVERT[tag]} {tagIdx === tags.length - 1 ? '' : '/'}
							</span>
						))}
					</p>
					<article className="articles-post-text text-wrap line-clamp-2 sm:line-clamp-3 ">
						{text}
					</article>
				</div>
			</Card>
		</Link>
	)
}
