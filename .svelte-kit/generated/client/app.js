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
	() => import('./nodes/27'),
	() => import('./nodes/28'),
	() => import('./nodes/29'),
	() => import('./nodes/30'),
	() => import('./nodes/31'),
	() => import('./nodes/32'),
	() => import('./nodes/33'),
	() => import('./nodes/34'),
	() => import('./nodes/35'),
	() => import('./nodes/36'),
	() => import('./nodes/37'),
	() => import('./nodes/38'),
	() => import('./nodes/39'),
	() => import('./nodes/40'),
	() => import('./nodes/41'),
	() => import('./nodes/42'),
	() => import('./nodes/43'),
	() => import('./nodes/44'),
	() => import('./nodes/45')
];

export const server_loads = [];

export const dictionary = {
		"/": [4],
		"/about": [5],
		"/admin": [6,[2]],
		"/admin/analytics/customers": [7,[2]],
		"/admin/analytics/products": [8,[2]],
		"/admin/analytics/sales": [9,[2]],
		"/admin/analytics/traffic": [10,[2]],
		"/admin/inventory": [11,[2]],
		"/admin/inventory/add": [12,[2]],
		"/admin/inventory/alerts": [13,[2]],
		"/admin/inventory/categories": [14,[2]],
		"/admin/inventory/import": [15,[2]],
		"/admin/inventory/[id]": [16,[2]],
		"/admin/orders": [17,[2]],
		"/admin/orders/delivered": [18,[2]],
		"/admin/orders/pending": [19,[2]],
		"/admin/orders/processing": [20,[2]],
		"/admin/orders/returns": [21,[2]],
		"/admin/orders/shipped": [22,[2]],
		"/admin/orders/[id]": [23,[2]],
		"/admin/products": [24,[2]],
		"/admin/products/add": [25,[2]],
		"/admin/products/reviews": [26,[2]],
		"/admin/products/[id]/edit": [27,[2]],
		"/admin/settings": [28,[2]],
		"/admin/settings/email": [29,[2]],
		"/admin/settings/general": [30,[2]],
		"/admin/settings/payments": [31,[2]],
		"/admin/settings/shipping": [32,[2]],
		"/cart": [33],
		"/categories": [34],
		"/categories/[slug]": [35,[3]],
		"/contact": [36],
		"/customize": [37],
		"/help": [38],
		"/profile": [39],
		"/profile/orders": [40],
		"/profile/settings": [41],
		"/sale": [42],
		"/search": [43],
		"/trending": [44],
		"/wishlist": [45]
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