import type { FormVariants } from './../type'

export const CLASS_VARIANTS: {
	[Key in FormVariants]: {
		inputClasses: string
		labelClasses: string
		spanClasses: string
	}
} = {
	default: {
		inputClasses:
			'outline-2 outline-black rounded p-1 pr-2 pl-2 w-full text-center text-start resize-none transition-all duration-300 text-black invalid:outline-red-700 invalid:text-red-700 group-[input] group-hover:scale-101 group-focus:scale-101 group-active:scale-y-101 invalid:placeholder:text-black/50 placeholder:text-start sm:text-start',
		labelClasses:
			'relative w-full min-w-1/2 max-w-3/4 sm:min-w-1/4 lg:max-w-[4/5] text-start group',
		spanClasses:
			'absolute text-[13px] font-bold -top-6.5 left-0 capitalize transition-all duration-300 group-hover:scale-115 group-hover:-top-5 group-active:scale-115'
	},
	'contact-form': {
		inputClasses:
			'text-raleway p-3 rounded-xs bg-white/95 w-full font-normal text-start resize-none transition-all duration-300 text-[#171717] invalid:outline-red-700 invalid:text-red-700 group-[input] group-hover:scale-101 group-focus:scale-101 group-active:scale-y-101 invalid:placeholder:text-black/50 placeholder:text-start sm:text-start',
		labelClasses:
			'relative w-full font-montserrat font-bold uppercase text-hover text-left',
		spanClasses: ''
	}
}

export const STATUS_CLASS_VARIANTS: {
	[Key in FormVariants]: {
		inputClasses: { error: string; success: string }
		spanClasses: { error: string; success: string }
	}
} = {
	default: {
		inputClasses: {
			error: 'outline-red-700 text-red-700 placeholder:text-red-700',
			success: 'outline-emerald-600'
		},
		spanClasses: {
			error: 'text-red-700',
			success: 'text-emerald-600'
		}
	},
	'contact-form': {
		inputClasses: {
			error: 'outline-2 outline-red-500 text-red-500 placeholder:text-red-500 font-normal',
			success: 'outline-2 outline-emerald-600 text-emerald-600'
		},
		spanClasses: {
			error: 'text-red-500',
			success: 'text-emerald-600'
		}
	}
}

export const FORM_CLASS_VARIANTS: { [Key in FormVariants]: string } = {
	default: 'relative flex flex-col items-center w-full justify-center gap-27.5 sm:gap-5',
	'contact-form':
		'relative flex flex-col items-start w-full justify-center gap-18 sm:gap-10'
}

export const BUTTON_CLASS_VARIANTS: { [Key in FormVariants]: string } = {
	default:
		'border-3 outline-black rounded-md w-full min-w-1/2 max-w-3/4 sm:min-w-1/4 lg:max-w-[4/5]  p-5 pt-2.5 pb-2.5 cursor-pointer transition-all hover:scale-105 opacity-100 focus:scale-105 lg:hover:scale-105 lg:focus:scale-110 disabled:cursor-not-allowed disabled:opacity-50 hover:disabled:scale-100',
	'contact-form':
		'bg-hover px-6 py-3 w-full text-black/85 text-main font-bold tracking-[1.6px] uppercase cursor-pointer transition-all opacity-100 hover:scale-105 focus:scale-105 lg:hover:scale-105 lg:focus:scale-110 disabled:cursor-not-allowed disabled:opacity-50 hover:disabled:scale-100 sm:w-60'
}

export const ERROR_MESSAGE_VARIANTS: { [Key in FormVariants]: string } = {
	default: 'absolute left-0 text-start text-[15px] text-red-700 font-raleway',
	'contact-form':
		'absolute top-[(calc(100%+4px))] left-0 text-start text-[12px] normal-case text-red-500 font-montserrat'
}
