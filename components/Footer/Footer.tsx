'use client'

import Link from 'next/link'

import { IconContext } from 'react-icons'

import { FOOTER_CONTENT } from './constants/constants'
import type { IconNames } from '@/types'

import { Icons } from '../Icons/Icons'

export default function Footer() {
	const { media, contact, info } = FOOTER_CONTENT

	return (
		<footer className="flex flex-col items-center p-6 pl-12 pr-12 border-t-2 border-hover  justify-between w-full bg-[#333333]/80 backdrop-blur-sm text-white/90 font-raleway space-y-10 xl:flex-row xl:items-start xl:gap-14 xl:p-12 xl:pl-14 xl:pr-14">
			<div className="basis-3/11 text-left space-y-7.5 pt-5 h-full">
				<h3 className="text-[22px] tracking-[2px] font-montserrat uppercase font-bold text-hover">
					{media.content.title}
				</h3>
				<div className="space-y-5 text-main font-normal">
					{media.content.text.map((text) => (
						<p className="leading-5.5" key={`footer-media-text-${text}`}>
							{text}
						</p>
					))}
				</div>
				<div className="flex gap-2.5 justify-start items-center">
					{media.content.links.map((link) => (
						<Link
							className="w-8 h-8 transition flex items-center justify-center duration-300 hover:brightness-105 hover:scale-105	active:brightness-105 active:scale-105 focus:brightness-150 focus:scale-105 focus-within:brightness-105 focus-within:scale-105"
							key={`footer-link-${link.site}`}
							href={link.href}
							target="_blank"
						>
							<IconContext
								value={{ color: 'black', size: `${link.site === 'telephone' ? '35' : '40'}` }}
							>
								<Icons variants={link.site as IconNames} />
							</IconContext>
						</Link>
					))}
				</div>
			</div>
			<div className="basis-3/11 text-center space-y-10 h-full lg:text-left lg:space-y-7.5 lg:pt-5">
				<h3 className="text-[22px] tracking-[2px] uppercase font-bold text-hover">
					{contact.content.title}
				</h3>
				<div className="flex gap-1 justify-center items-center lg:hidden">
					{media.content.links.map((link) => (
						<Link
							className="w-8 h-8 transition flex items-center justify-center duration-300 hover:brightness-105 hover:scale-105	active:brightness-105 active:scale-105 focus:brightness-150 focus:scale-105 focus-within:brightness-105 focus-within:scale-105"
							key={`footer-link-${link.site}`}
							href={link.href}
							target="_blank"
						>
							<IconContext
								value={{ color: 'black', size: `${link.site === 'telephone' ? '35' : '40'}` }}
							>
								<Icons variants={link.site as IconNames} />
							</IconContext>
						</Link>
					))}
				</div>
				<h2 className="text-3xl font-bold">FORM WILL BE HERE</h2>
			</div>
			<div className="basis-3/11 flex flex-col w-fit justify-center items-center gap-10 lg:items-start lg:gap-7.5 lg:pt-5">
				<h3 className="text-[22px] tracking-[2px] uppercase font-bold text-hover">
					{info.content.title}
				</h3>
				<div className="flex flex-col gap-10 justify-center items-center lg:flex-col-reverse lg:items-start lg:gap-5">
					<Link
						className="capitalize underline font-bold lg:text-[15px]"
						href={info.content.link.href ? info.content.link.href : ''}
						target="_blank"
					>
						{info.content.link.text}
					</Link>
					<div className="text-main leading-5.5 font-normal *:lg:mr-1 *:mr-4">
						<span>{info.content.text[0]}</span>
						<span>{info.content.emoticon}</span>
						<span>{info.content.text[1]}</span>
					</div>
				</div>
			</div>
		</footer>
	)
}
