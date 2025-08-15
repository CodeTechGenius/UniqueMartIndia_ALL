export { matchers } from './matchers.js';

export const nodes = [
	() => import('./nodes/0'),
	() => import('./nodes/1'),
	() => import('./nodes/2'),
	() => import('./nodes/3'),
	() => import('./nodes/4'),
	() => import('./nodes/5'),
	() => import('./nodes/6'),
	() => import('./nodes/7'),
	() => import('./nodes/8'),
	() => import('./nodes/9'),
	() => import('./nodes/10'),
	() => import('./nodes/11'),
	() => import('./nodes/12'),
	() => import('./nodes/13'),
	() => import('./nodes/14'),
	() => import('./nodes/15'),
	() => import('./nodes/16'),
	() => import('./nodes/17'),
	() => import('./nodes/18'),
	() => import('./nodes/19'),
	() => import('./nodes/20'),
	() => import('./nodes/21'),
	() => import('./nodes/22'),
	() => import('./nodes/23'),
	() => import('./nodes/24'),
	() => import('./nodes/25'),
	() => import('./nodes/26'),
	() => import('./nodes/27')
];

export const server_loads = [];

export const dictionary = {
		"/": [4],
		"/about": [5],
		"/admin": [6,[2]],
		"/admin/inventory": [7,[2]],
		"/admin/inventory/add": [8,[2]],
		"/admin/inventory/[id]": [9,[2]],
		"/admin/orders": [10,[2]],
		"/admin/orders/pending": [11,[2]],
		"/admin/orders/processing": [12,[2]],
		"/admin/orders/[id]": [13,[2]],
		"/admin/settings": [14,[2]],
		"/cart": [15],
		"/categories": [16],
		"/categories/[slug]": [17,[3]],
		"/contact": [18],
		"/customize": [19],
		"/help": [20],
		"/profile": [21],
		"/profile/orders": [22],
		"/profile/settings": [23],
		"/sale": [24],
		"/search": [25],
		"/trending": [26],
		"/wishlist": [27]
	};

export const hooks = {
	handleError: (({ error }) => { console.error(error) }),
	
	reroute: (() => {}),
	transport: {}
};

export const decoders = Object.fromEntries(Object.entries(hooks.transport).map(([k, v]) => [k, v.decode]));

export const hash = false;

export const decode = (type, value) => decoders[type](value);

export { default as root } from '../root.js';