'use client'

import Link from 'next/link'

import { IconContext } from 'react-icons'

import { Contact, FooterHeading, FooterSection } from './components'
import { FOOTER_CONTENT } from './constants/constants'
import type { IconNames } from '@/types'

import { Icons } from '../Icons/Icons'
import { Separator } from '../Separator'

export default function Footer() {
	const { media, contact, info } = FOOTER_CONTENT

	return (
		<footer className="flex flex-col items-center p-12 pl-6 pr-6 border-t-2 justify-center border-hover w-full bg-[#333333]/80 backdrop-blur-sm text-white/90 font-raleway space-y-10 lg:flex-row lg:items-start lg:gap-14 lg:p-14 lg:pl-12 lg:pr-12">
			<FooterSection>
				<FooterHeading>{media.content.title}</FooterHeading>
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
							className="w-8 h-8 transition flex items-center justify-center duration-300 hover:brightness-105 hover:scale-105 active:brightness-105 active:scale-105 focus:brightness-150 focus:scale-105 focus-within:brightness-105 focus-within:scale-105"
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
				<Separator type="vertical" />
			</FooterSection>
			<FooterSection type="form">
				<Contact title={contact.content.title} />
				<Separator type="vertical" />
			</FooterSection>
			<FooterSection>
				<FooterHeading>{info.content.title}</FooterHeading>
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
			</FooterSection>
		</footer>
	)
}
