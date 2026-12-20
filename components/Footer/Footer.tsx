'use client'

import Image from 'next/image'
import Link from 'next/link'

import { IconContext } from 'react-icons'

import Logo1 from '@/public/logo3.png'

import { Contact, FooterHeading, FooterNavigation, FooterSection } from './components'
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
				<div className="flex flex-col gap-10 w-3/4 justify-center items-center lg:items-start lg:gap-10">
					<Image
						src={Logo1}
						alt="logo"
						className="object-contain w-3/4 min-w-[40vw] max-w-[65vw] sm:max-w-[35vw] md:max-w-[30vw] lg:min-w-[15vw] lg:max-w-[20vw] xl:min-w-[10vw] xl:max-w-[15vw]"
						loading="eager"
						preload
					/>
					<FooterNavigation />
					<div className="space-y-2.5 w-full relative after:absolute after:h-0.5 mt-2.5 after:bg-white/20 after:w-full after:left-0 after:-top-5.5 after:rounded-sm">
						<div className="text-main select-none leading-5.5 font-normal font-raleway text-white/75 *:lg:mr-1 *:mr-4">
							<span>{info.content.text[0]}</span>
							<span>{info.content.emoticon}</span>
							<span>{info.content.text[1]}</span>
						</div>
						<Link
							className="capitalize underline text-hover font-bold transition-colors duration-250 hover:text-white lg:text-[15px]"
							href={info.content.link.href ? info.content.link.href : ''}
							target="_blank"
						>
							{info.content.link.text}
						</Link>
					</div>
				</div>
			</FooterSection>
		</footer>
	)
}
