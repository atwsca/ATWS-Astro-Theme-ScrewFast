// An array of links for navigation bar
const siteName = 'BrightPaws Vet';

const atwsFooter =
	'Kamloops <a class="text-orange-500 dark:text-yellow-500" href="https://www.atws.ca/kamloops-website-design/">Web Design</a> and <a class="text-orange-500 dark:text-yellow-500" href="https://www.atws.ca/kamloops-seo/">SEO</a> Provided by <a class="text-orange-500 dark:text-yellow-500" href="https://www.atws.ca/">Adroit Technologies</a>. All Rights Reserved.';

const navBarLinks = [
	{ name: 'Home', url: '/' },
	{ name: 'About Us', url: '/about' },
	{ name: 'Services', url: '/services' },
	{ name: 'Appointments', url: '/appointments' },
	{ name: 'Resources', url: '/resources' },
	{ name: 'Contact Us', url: '/contact' },
];
// An array of links for footer
const footerLinks = [
	{
		section: 'BrightPaws Vet',
		links: [
			{ name: 'Home', url: '/' },
			{ name: 'About Us', url: '/about' },
			{ name: 'Services', url: '/services' },
			{ name: 'Appointments', url: '/appointments' },
			{ name: 'Resources', url: '/resources' },
			{ name: 'Contact Us', url: '/contact' },
		],
	},
];
// An object of links for social icons
const socialLinks = {
	facebook: '#',
	x: '#',
};

export default {
	siteName,
	atwsFooter,
	navBarLinks,
	footerLinks,
	socialLinks,
};
