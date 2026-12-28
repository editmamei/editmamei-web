<script lang="ts">
	import { cookieConsent } from '#lib/stores/cookieConsent.ts';
</script>

<p class="mt-4 text-copy text-brand/85">
	<strong class="font-semibold text-brand">Only if you accept cookies:</strong> we use
	<a
		href="https://clarity.microsoft.com"
		rel="noopener noreferrer"
		class="font-semibold text-brand underline underline-offset-4">Microsoft Clarity</a
	>. It records how a visit goes, such as the pages, clicks, scrolling and mouse movement, and makes
	heatmaps from them, so we can see where the site is hard to use. If you decline, or don't answer,
	Clarity is not loaded: it sets no cookies and Microsoft gets nothing from it.
</p>
<ul class="mt-4 space-y-2 text-copy text-brand/85">
	<li>
		<strong class="font-semibold text-brand">On editmamei.com,</strong> Clarity sets
		<code class="rounded bg-prompt-border px-1.5 py-0.5 font-mono text-fine">_clck</code>, which
		recognizes your browser on a later visit and lasts up to a year, and the short-lived
		<code class="rounded bg-prompt-border px-1.5 py-0.5 font-mono text-fine">_clsk</code>, which
		ties together the pages of one visit.
	</li>
	<li>
		<strong class="font-semibold text-brand">On Microsoft's own addresses,</strong> Microsoft sets
		cookies too:
		<code class="rounded bg-prompt-border px-1.5 py-0.5 font-mono text-fine">MUID</code>,
		<code class="rounded bg-prompt-border px-1.5 py-0.5 font-mono text-fine">CLID</code>,
		<code class="rounded bg-prompt-border px-1.5 py-0.5 font-mono text-fine">SM</code>,
		<code class="rounded bg-prompt-border px-1.5 py-0.5 font-mono text-fine">MR</code>
		and
		<code class="rounded bg-prompt-border px-1.5 py-0.5 font-mono text-fine">ANONCHK</code>. The
		longest lasts about 13 months. Microsoft handles this data under its
		<a
			href="https://privacy.microsoft.com/en-us/privacystatement"
			rel="noopener noreferrer"
			class="font-semibold text-brand underline underline-offset-4">privacy statement</a
		>.
	</li>
</ul>
<p class="mt-6 text-copy text-brand/85">
	<strong class="font-semibold text-brand">Also only if you accept:</strong> we use Cloudflare Zaraz to
	see how a visit goes from page to page: the pages you open, what you click and when, and the site you
	came from. Cloudflare keeps this with your IP address, your browser, device and language, your approximate
	location, such as your city, and two random numbers, one for your browser and one for the visit. The
	numbers are kept in your browser's storage for editmamei.com, not in a cookie, and they are not sent
	to Editmamei Connect or to any other site. We use them for up to a year; the next page you open here
	after that removes them.
</p>
<p class="mt-6 text-copy text-brand/85">
	You can change your choice at any time using the
	<button
		onclick={() => cookieConsent.reopen()}
		class="cursor-pointer font-semibold text-brand underline underline-offset-4"
	>
		Cookie preferences
	</button>
	link in the site footer. If you take a yes back, Clarity stops, and its cookies on editmamei.com and
	the two random numbers are removed. The cookies on Microsoft's addresses can only be removed in your
	browser's settings.
</p>
<p class="mt-6 text-copy text-brand/85">
	<strong class="font-semibold text-brand">For every visit, without cookies:</strong> the site uses
	<a
		href="https://www.cloudflare.com/web-analytics/"
		rel="noopener noreferrer"
		class="font-semibold text-brand underline underline-offset-4">Cloudflare Web Analytics</a
	>
	to count page views and visits, see which sites send visitors here, and measure page speed. It reports
	the page, the referring site, your browser and device type, your country, and load timings. It sets
	no cookies, so it runs whichever choice you make above. The site also counts clicks on its links and
	buttons, and actions such as playing a video, using Cloudflare Zaraz. If you haven't accepted cookies,
	each count holds the name of the action, the page it happened on, the time, your browser and device
	type, and your approximate location, such as your city. Like any request to this site, it reaches Cloudflare
	from your IP address, but we leave the address out of the count, and every count carries the same placeholder
	instead of a number for your browser. It sets no cookies and stores nothing on your device, so it runs
	even if you decline. These counts aren't sent to anyone else, except that Clarity records the same actions
	if you accepted cookies. Cloudflare processes this data under its
	<a
		href="https://www.cloudflare.com/privacypolicy/"
		rel="noopener noreferrer"
		class="font-semibold text-brand underline underline-offset-4">privacy policy</a
	>.
</p>
