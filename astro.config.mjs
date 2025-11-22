// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

// https://astro.build/config
export default defineConfig({
	integrations: [
		starlight({
			title: "YDW DOCS",
			favicon: '/favicon.png',
			social: [
				{ icon: 'github', label: 'GitHub', href: 'https://github.com/rahulydw' }, 
				{ icon: 'linkedin', label: 'LinkedIn', href: 'https://linkedin.com/in/iamrahulydw' },  
				{ icon: 'youtube', label: 'YouTube', href: 'https://youtube.com/@rahulydw' }, 
				{ icon: 'twitter', label: 'Twitter', href: 'https://twitter.com/rahulydw' },
			],
			sidebar: [
				{
					label: 'HTML',
					items: [
						{ label: 'Intro', slug: 'notes/html/part1' },
						{ label: "Tags", slug: 'notes/html/part2'},
						{ label: "Attributes", slug: 'notes/html/part3'},
					],
				},
				{
					label: 'CSS',
					items: [
						{ label: 'CSS Units', slug: 'notes/css/part1' },
						{ label: "Typography, Colors & Backgrounds", slug: 'notes/css/part2'},
						{ label: "Box Model & Layout", slug: 'notes/css/part3'},
						{ label: "Positioning, Transition & Media Querys", slug: 'notes/css/part4'},
						{ label: "Variables & Miscellaneous", slug: 'notes/css/part5'},
					],
				},
				{
					label: 'JavaScript',
					items: [
						{ label: 'JavaScript Data Types', slug: 'notes/js/part1' },
						{ label: "Conversion & Coercion", slug: 'notes/js/part2'},
						{ label: "Functions", slug: 'notes/js/part3'},
						{ label: "Advanced Functions", slug: 'notes/js/part4'},
						{ label: "Control Flow", slug: 'notes/js/part5'},
						{ label: "Arrays", slug: 'notes/js/part6'},
						{ label: "Objects", slug: 'notes/js/part7'},
						{ label: "ES6+ Features", slug: 'notes/js/part8'},
						{ label: "Error Handling", slug: 'notes/js/part9'},
						{ label: "Asynchronous Programming", slug: 'notes/js/part10'},
						{ label: "Scope & Execution", slug: 'notes/js/part11'},
						{ label: "Advanced Concepts", slug: 'notes/js/part12'},
						{ label: "OOP (Object-Oriented Programming)", slug: 'notes/js/part13'},
						{ label: "DOM Manipulation & Events", slug: 'notes/js/part14'},
					],
				},
				{
					label: 'Reference',
					autogenerate: { directory: 'reference' },
				},
			],
		}),
	],	
});
