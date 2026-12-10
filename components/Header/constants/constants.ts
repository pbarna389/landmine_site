import { FEATURE_AVAILABILITY, NAV_ICONS_BASE } from '@/constants/constants'
import type { LinkWithIconsType } from '@/types'

export type NavItem =
	| {
			enabled: false
			href: string
			text: string
			content?: NavItem[]
	  }
	| {
			enabled: true
			href: string
			navContentEnabled: boolean
			text: string
			content?: NavItem[]
	  }

export const ENABLED_NAVIGATION_POINTS = [
	'/articles',
	'/music',
	'/videos',
	'/about',
	'/home'
]

export const NAV_ELEMENTS: NavItem[] = [
	{
		text: 'főoldal',
		href: '/home',
		enabled: FEATURE_AVAILABILITY.home,
		navContentEnabled: true
	},
	{
		text: 'adatlap',
		href: '/about',
		enabled: FEATURE_AVAILABILITY.about,
		navContentEnabled: true
	},
	{
		text: 'gitároktatás',
		enabled: FEATURE_AVAILABILITY.classes,
		navContentEnabled: false,
		href: '/classes',
		content: [
			{
				href: '/#intro',
				text: 'Bemutatkozás',
				enabled: true,
				navContentEnabled: false
			},
			{
				href: '/#premise',
				text: 'Amire számíthatsz',
				enabled: true,
				navContentEnabled: false
			},
			{
				href: '/#possibilities',
				text: 'Irányok és lehetőségek',
				enabled: true,
				navContentEnabled: false
			},
			{
				href: '/#prices',
				text: 'Helyszín és árak',
				enabled: true,
				navContentEnabled: false
			}
		]
	},
	{
		text: 'Leckék',
		href: '/examples',
		enabled: FEATURE_AVAILABILITY.examples,
		content: [
			{
				text: 'Rock/Metal',
				href: '/metal',
				enabled: false,
				content: [
					{
						text: 'Klasszik Rock',
						href: '/1',
						enabled: false
					},
					{
						text: 'Drop Metal',
						href: '/2',
						enabled: false
					},
					{
						text: 'Pop-Rock',
						href: '/3',
						enabled: false
					},
					{
						text: 'Grunge',
						href: '/4',
						enabled: false
					},
					{
						text: 'Thrash',
						href: '/5',
						enabled: false
					}
				]
			},
			{
				text: 'Funk/Pop/Aku',
				href: '/funk-pop',
				enabled: false,
				content: [
					{
						text: 'Funk',
						href: '/1',
						enabled: false
					},
					{
						text: 'Fingerpicking',
						href: '/2',
						enabled: false
					},
					{
						text: 'Akusztikus',
						href: '/3',
						enabled: false
					},
					{
						text: 'Klasszikus',
						href: '/4',
						enabled: false
					},
					{
						text: 'Sláger/Átirat',
						href: '/5',
						enabled: false
					}
				]
			},
			{
				text: 'Blues/Jazz',
				href: '/blues-jazz',
				enabled: false,
				content: [
					{
						text: 'Texas Blues',
						href: '/1',
						enabled: false
					},
					{
						text: 'Jazzrock',
						href: '/2',
						enabled: false
					},
					{
						text: 'Swing',
						href: '/3',
						enabled: false
					},
					{
						text: 'Jazz Gyaki',
						href: '/4',
						enabled: false
					},
					{
						text: 'Blues Lickek',
						href: '/5',
						enabled: false
					}
				]
			},
			{
				text: 'Technika/Elmélet',
				href: '/tech-theory',
				enabled: false,
				content: [
					{
						text: 'Neoclassic',
						href: '/1',
						enabled: false
					},
					{
						text: 'Tapping',
						href: '/2',
						enabled: false
					},
					{
						text: 'Tremolókar',
						href: '/3',
						enabled: false
					},
					{
						text: 'Tercpárhuzam',
						href: '/4',
						enabled: false
					},
					{
						text: 'Kidolgozás',
						href: '/5',
						enabled: false
					}
				]
			}
		]
	},
	{
		text: 'videók',
		href: '/videos',
		enabled: FEATURE_AVAILABILITY.videos,
		navContentEnabled: true,
		content: [
			{
				href: '/vlog',
				text: 'Gitáros csemegék',
				enabled: true,
				navContentEnabled: true,
				content: [
					{
						text: 'Zenei csemegék',
						href: '/PLn5cNXlh5JYNmWSHVLMsA6F_3wNRhaofk',
						enabled: true,
						navContentEnabled: true
					},
					{
						text: 'Technikák',
						href: '/PLn5cNXlh5JYNJwmXN08v2fKEoC7dwTKWv',
						enabled: true,
						navContentEnabled: true
					},
					{
						text: 'Gitáros egypercesek',
						href: '/PLn5cNXlh5JYPHRBJL_zEBp0TZ7bktfo6Y',
						enabled: true,
						navContentEnabled: true
					},
					{
						text: 'Riffek és akkordmenetek',
						href: '/PLn5cNXlh5JYOkBpxQwINbPpTYBdFwn_xD',
						enabled: true,
						navContentEnabled: true
					},
					{
						text: 'Lickek hazai gitárosoktól',
						href: '/PLn5cNXlh5JYP7tqC2WmM6yB86XyK1Crwb',
						enabled: true,
						navContentEnabled: true
					},
					{
						text: 'Saját lickek',
						href: '/PLn5cNXlh5JYMDfijriMMmsFTR2MQPFTp0',
						enabled: true,
						navContentEnabled: true
					}
				]
			},
			{
				href: '/theory',
				text: 'Zeneelmélet',
				enabled: true,
				navContentEnabled: true,
				content: [
					{
						text: 'Zeneelméleti videók',
						href: '/PLn5cNXlh5JYOK0qIXqaZz0LsQ0zHpK30U',
						enabled: true,
						navContentEnabled: true
					},
					{
						text: 'Improvizálás',
						href: '/PLn5cNXlh5JYP_qrnVQGcRtylKSUVF5AOU',
						enabled: true,
						navContentEnabled: true
					},
					{
						text: 'Zeneírás',
						href: '/PLn5cNXlh5JYMEgspuw_Ns5tqzHOF0zCro',
						enabled: true,
						navContentEnabled: true
					}
				]
			},
			{
				text: 'Havi egy szóló',
				enabled: true,
				navContentEnabled: false,
				href: '/solo-game'
			}
		]
	},
	{
		text: 'zenék',
		href: '/music',
		enabled: FEATURE_AVAILABILITY.music,
		navContentEnabled: true,
		content: [
			{
				text: 'The New Era',
				href: '/3',
				enabled: true,
				navContentEnabled: true
			},
			{
				text: 'Middle Ages',
				href: '/2',
				enabled: true,
				navContentEnabled: true
			},
			{
				text: 'Early Years',
				href: '/1',
				enabled: true,
				navContentEnabled: true
			}
		]
	},
	{
		text: 'cikkek',
		href: '/articles',
		enabled: FEATURE_AVAILABILITY.articles,
		navContentEnabled: true,
		content: [
			{
				text: 'Összes cikk',
				href: '/all',
				enabled: true,
				navContentEnabled: true,
				content: [
					{
						text: 'Improvizációs lehetőségek',
						href: '/1',
						enabled: true,
						navContentEnabled: true
					},
					{
						text: 'Gyakorlási terv',
						href: '/2',
						enabled: true,
						navContentEnabled: true
					},
					{
						text: 'Zenék leszedése hallásból',
						href: '/3',
						enabled: true,
						navContentEnabled: false
					},
					{
						text: 'Szóló-leszedés',
						href: '/4',
						enabled: true,
						navContentEnabled: true
					},
					{
						text: 'The Devil Put Dinosaurs here - Ajánló',
						href: '/5',
						enabled: true,
						navContentEnabled: true
					},
					{
						text: 'Zene és önismeret',
						href: '/6',
						enabled: true,
						navContentEnabled: true
					}
				]
			},
			{
				text: 'Zeneelmélet',
				href: '/theory',
				enabled: true,
				navContentEnabled: true,
				content: [
					{
						text: 'Improvizációs lehetőségek',
						href: '/1',
						enabled: true,
						navContentEnabled: true
					}
				]
			},
			{
				text: 'Tippek',
				href: '/advices',
				enabled: true,
				navContentEnabled: true,
				content: [
					{
						text: 'Gyakorlási terv',
						href: '/2',
						enabled: true,
						navContentEnabled: true
					},
					{
						text: 'Zenék leszedése hallásból',
						href: '/3',
						enabled: true,
						navContentEnabled: false
					},
					{
						text: 'Szóló-leszedés',
						href: '/4',
						enabled: true,
						navContentEnabled: true
					}
				]
			},
			{
				text: 'Érdekességek',
				href: '/facts',
				enabled: true,
				navContentEnabled: true,
				content: [
					{
						text: 'Zenék leszedése hallásból',
						href: '/3',
						enabled: true,
						navContentEnabled: false
					},
					{
						text: 'Szóló-leszedés',
						href: '/4',
						enabled: true,
						navContentEnabled: true
					}
				]
			},
			{
				text: 'Zenékről',
				href: '/music',
				enabled: true,
				navContentEnabled: true,
				content: [
					{
						text: 'The Devil Put Dinosaurs here - Ajánló',
						href: '/5',
						enabled: true,
						navContentEnabled: true
					}
				]
			},
			{
				text: 'Filozófia',
				href: '/philosophy',
				enabled: true,
				navContentEnabled: false,
				content: [
					{
						text: 'Zene és önismeret',
						href: '/6',
						enabled: true,
						navContentEnabled: false
					}
				]
			}
		]
	}
]

export const NAV_ICONS_MOBILE: LinkWithIconsType = [...NAV_ICONS_BASE]
