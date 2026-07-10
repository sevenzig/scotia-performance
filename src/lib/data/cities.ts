// City landing page data for local SEO
// Each city served by Scotia Performance Auto (24 Sacandaga Rd, Scotia, NY 12302)

export interface CityData {
	slug: string;
	name: string;
	state: string;
	county: string;
	headline: string;
	subheadline: string;
	introCopy: string;
	distance: string;
	estimatedTime: string;
	directions: string;
	googleMapsDirectionsUrl: string;
	landmarks: string[];
	seo: {
		title: string;
		description: string;
		keywords: string;
		canonicalUrl: string;
	};
}

export const cities: CityData[] = [
	{
		slug: 'schenectady',
		name: 'Schenectady',
		state: 'NY',
		county: 'Schenectady County',
		headline: 'Auto Repair & Service in Schenectady, NY',
		subheadline: 'ASE-certified mechanics just across the Mohawk River in Scotia',
		introCopy:
			'Scotia Performance Auto is your trusted mechanic serving Schenectady every day — our shop is just 3 miles across the Mohawk River, less than 10 minutes from downtown or the Stockade district. Whether you need an oil change, AC service, brake work, or a full engine build, our ASE-certified technicians deliver honest diagnostics and quality repairs at fair prices. No dealership markup, no surprises on your bill.',
		distance: '3.2 miles',
		estimatedTime: '8–12 minutes',
		directions:
			"Take NY-5 West for 3 miles. Turn right onto Sacandaga Rd. We're at 24 Sacandaga Rd on the right.",
		googleMapsDirectionsUrl:
			'https://www.google.com/maps/dir/Schenectady,+NY/24+Sacandaga+Rd,+Scotia,+NY+12302',
		landmarks: ['Proctors Theatre', 'Union College', 'Stockade Historic District'],
		seo: {
			title: 'Auto Repair in Schenectady, NY | Scotia Performance Auto',
			description:
				'Trusted auto repair near Schenectady, NY. Scotia Performance Auto is just 3 miles away in Scotia — ASE-certified mechanics, honest pricing, same-day diagnostics. Call (518) 280-1698.',
			keywords:
				'auto repair Schenectady NY, car repair Schenectady, brake service Schenectady NY, AC repair Schenectady, mechanic near Schenectady, oil change Schenectady NY',
			canonicalUrl: 'https://scotiaperformance.com/auto-repair-schenectady-ny'
		}
	},
	{
		slug: 'scotia',
		name: 'Scotia',
		state: 'NY',
		county: 'Schenectady County',
		headline: 'Expert Auto Repair in Scotia, NY',
		subheadline: 'Your hometown mechanic at 24 Sacandaga Rd — right here in Scotia',
		introCopy:
			"Scotia Performance Auto is your local mechanic right here in Scotia, NY. Conveniently located at 24 Sacandaga Rd, we're the trusted choice for Scotia and Schenectady County residents who want ASE-certified work, honest pricing, and fast turnaround. No dealership upsells, no runaround — just quality automotive service from your neighbors.",
		distance: 'Local — in Scotia',
		estimatedTime: 'Just minutes away',
		directions:
			"We're at 24 Sacandaga Rd in Scotia. Easy access from Mohawk Ave and Veterans Memorial Bridge. Plenty of on-site parking.",
		googleMapsDirectionsUrl:
			'https://www.google.com/maps/place/24+Sacandaga+Rd,+Scotia,+NY+12302',
		landmarks: ['Veterans Memorial Bridge', 'Scotia-Glenville Schools', 'Collins Lake'],
		seo: {
			title: 'Auto Repair in Scotia, NY | Scotia Performance Auto',
			description:
				'Scotia Performance Auto — your hometown mechanic in Scotia, NY. ASE-certified auto repair, maintenance, and performance tuning at 24 Sacandaga Rd. Call (518) 280-1698.',
			keywords:
				'auto repair Scotia NY, mechanic Scotia NY, car repair Scotia, oil change Scotia NY, brake service Scotia, performance tuning Scotia NY, auto shop Scotia',
			canonicalUrl: 'https://scotiaperformance.com/auto-repair-scotia-ny'
		}
	},
	{
		slug: 'rotterdam',
		name: 'Rotterdam',
		state: 'NY',
		county: 'Schenectady County',
		headline: 'Auto Repair & Tuning in Rotterdam, NY',
		subheadline: 'Serving Rotterdam drivers from our Scotia shop — just 9 miles away',
		introCopy:
			"Rotterdam drivers trust Scotia Performance Auto for professional auto repair and performance work. Our shop is 9 miles away in Scotia — a quick drive via Broadway and the Western Gateway Bridge. Skip the dealership prices and chain shop upsells. Our ASE-certified technicians give you straight talk on what your car needs and fix it right the first time.",
		distance: '9.3 miles',
		estimatedTime: '10–15 minutes',
		directions:
			"Take Guilderland Ave to Broadway, then cross the Western Gateway Bridge. Continue on Mohawk Ave to 1st St in Scotia, then turn onto Sacandaga Rd. We're at 24 Sacandaga Rd on the right.",
		googleMapsDirectionsUrl:
			'https://www.google.com/maps/dir/Rotterdam,+NY/24+Sacandaga+Rd,+Scotia,+NY+12302',
		landmarks: ['Rotterdam Square Mall', 'Western Gateway Bridge', 'Guilderland Ave corridor'],
		seo: {
			title: 'Auto Repair in Rotterdam, NY | Scotia Performance Auto',
			description:
				'Need auto repair near Rotterdam, NY? Scotia Performance Auto is 9 miles away in Scotia. Expert mechanics, fair prices, fast turnaround. Call (518) 280-1698.',
			keywords:
				'auto repair Rotterdam NY, car repair Rotterdam NY, mechanic Rotterdam NY, brake service Rotterdam, oil change Rotterdam NY, performance tuning Rotterdam',
			canonicalUrl: 'https://scotiaperformance.com/auto-repair-rotterdam-ny'
		}
	},
	{
		slug: 'glenville',
		name: 'Glenville',
		state: 'NY',
		county: 'Schenectady County',
		headline: 'Auto Repair & Maintenance in Glenville, NY',
		subheadline: 'Your nearest ASE-certified auto shop, just minutes from Glenville',
		introCopy:
			"Glenville residents have a trusted auto repair shop right next door in Scotia. Scotia Performance Auto is just minutes away off Freemans Bridge Road — close enough for drop-offs before work and same-day pickups. We handle everything from oil changes and NYS inspections to brake jobs, AC service, and full performance builds for Glenville drivers who expect real results.",
		distance: '4.1 miles',
		estimatedTime: '7–10 minutes',
		directions:
			"Take Freemans Bridge Rd south across the bridge and continue to Sacandaga Rd. Turn right — we're at 24 Sacandaga Rd on the left.",
		googleMapsDirectionsUrl:
			'https://www.google.com/maps/dir/Glenville,+NY/24+Sacandaga+Rd,+Scotia,+NY+12302',
		landmarks: ['Freemans Bridge', 'Maalwyck Park', 'Glenville Town Hall'],
		seo: {
			title: 'Auto Repair in Glenville, NY | Scotia Performance Auto',
			description:
				'Auto repair near Glenville, NY? Scotia Performance is just minutes away in Scotia. ASE-certified technicians for repair, maintenance, and performance. Call (518) 280-1698.',
			keywords:
				'auto repair Glenville NY, car repair Glenville, mechanic Glenville NY, brake service Glenville, oil change Glenville NY, auto maintenance Glenville',
			canonicalUrl: 'https://scotiaperformance.com/auto-repair-glenville-ny'
		}
	},
	{
		slug: 'east-glenville',
		name: 'East Glenville',
		state: 'NY',
		county: 'Schenectady County',
		headline: 'Auto Repair Near East Glenville, NY',
		subheadline: 'Trusted auto service for Route 50 corridor drivers — 10 minutes to Scotia',
		introCopy:
			'East Glenville drivers on the Route 50 corridor have a reliable auto repair shop just 10 minutes away in Scotia. Scotia Performance Auto handles everything your vehicle needs — from scheduled maintenance and NYS inspections to brake service, AC repair, and performance tuning — with ASE-certified technicians and upfront pricing every time.',
		distance: '6.2 miles',
		estimatedTime: '10–12 minutes',
		directions:
			"Take NY-50 (Saratoga Rd) South to Freemans Bridge Rd. Turn left and continue south to Sacandaga Rd. Turn left — we're at 24 Sacandaga Rd on the right.",
		googleMapsDirectionsUrl:
			'https://www.google.com/maps/dir/East+Glenville,+NY/24+Sacandaga+Rd,+Scotia,+NY+12302',
		landmarks: ['Route 50 (Saratoga Rd)', 'Christman Sanctuary', 'Glenville Hills'],
		seo: {
			title: 'Auto Repair Near East Glenville, NY | Scotia Performance Auto',
			description:
				"Serving East Glenville, NY drivers from our Scotia shop — just 10 minutes via Route 50. ASE-certified auto repair, maintenance, and performance. Call (518) 280-1698.",
			keywords:
				'auto repair East Glenville NY, car repair East Glenville, mechanic near East Glenville, auto service East Glenville NY, brake repair near me Glenville NY',
			canonicalUrl: 'https://scotiaperformance.com/auto-repair-east-glenville-ny'
		}
	}
];

export function getCityData(slug: string): CityData {
	const city = cities.find((c) => c.slug === slug);
	if (!city) throw new Error(`City data not found for slug: ${slug}`);
	return city;
}
