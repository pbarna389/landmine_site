'use client'

import {
	CONTACT_FORM_DEFAULT_VALUES,
	CONTACT_FORM_INPUTS,
	CONTACT_FORM_TEXT_CONTENT
} from './constants/constants'
import type { ActionStateType } from '@/types'

import { emailAction } from './actions/actions'
import { CONTACT_FORM_SCHEMA } from './schema/schema'
import { Form } from '../../../Form'
import { FooterHeading } from '../FooterHeading'

const initialState: ActionStateType = { status: 'idle' }

type ContactProps = {
	title: string
}

export function Contact({ title }: ContactProps) {
	return (
		<div
			id="message"
			className="w-full text-center mb-0 space-y-7.5 p-5 bg-black/35 border border-hover/40 border-t-4 border-t-hover rounded-xs sm:p-6"
		>
			<FooterHeading className="font-montserrat text-white tracking-[2px]">
				{title}
			</FooterHeading>
			<Form
				defaultValues={CONTACT_FORM_DEFAULT_VALUES}
				inputs={CONTACT_FORM_INPUTS}
				schema={CONTACT_FORM_SCHEMA}
				messageTexts={CONTACT_FORM_TEXT_CONTENT}
				action={emailAction}
				initialState={initialState}
				variant="contact-form"
			/>
		</div>
	)
}
