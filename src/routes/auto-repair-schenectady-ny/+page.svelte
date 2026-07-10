<script lang="ts">
	import CityLandingPage from '$lib/components/CityLandingPage.svelte';
	import { getCityData } from '$lib/data/cities';

	const city = getCityData('schenectady');
</script>

<CityLandingPage {city} />
