<script lang="ts" module>
	/** One price a card can show, with everything that changes with it. */
	export interface Offer {
		strip: string;
		amount: string;
		/** The line under the amount: "a month", "for 2,000 credits". */
		per: string;
		action: {
			label: string;
			href: string;
			track: string;
			nofollow?: boolean;
		};
		note: string;
	}

	export interface Plan {
		id?: string;
		name: string;
		tone: 'celadon' | 'lime' | 'sage' | 'deep';
		/** Who it is for. */
		for: string;
		offer: Offer;
		/** What the card shows when the page's switch is on Yearly. Without it, the card stays as it is. */
		yearly?: Offer;
		/** The bold line over the list: "Everything in Free, plus:". */
		plus?: string;
		/** Each feature by its name, what it does, and the page that shows it. */
		gets: { name: string; what: string; href?: string; id?: string }[];
		/** A link under the list, to all of it. */
		all?: { text: string; href: string };
	}
</script>

<script lang="ts">
	import { solid, textLink } from '#lib/ui.ts';

	// Every plan as a card, from a list, so a plan is added or dropped on the page that lists them. Rows are shared
	// (subgrid), so prices, buttons and lists line up however the text wraps. On a phone the cards stack, so each is
	// kept short enough to compare: the price sits beside the name, and the list opens with a tap.
	let { plans }: { plans: Plan[] } = $props();

	const uid = $props.id();

	const tones = {
		celadon: { strip: 'bg-celadon', body: 'bg-white' },
		lime: { strip: 'bg-brand-deep text-accent', body: 'bg-accent/45' },
		sage: { strip: 'bg-brand text-white', body: 'bg-celadon/45' },
		deep: { strip: 'bg-terracotta-ink text-white', body: 'bg-ochre/35' }
	};

	// Whole class names, so the build finds them. Radio buttons and CSS do the switching, so it works before the
	// page's script does.
	const whenMonthly = 'group-has-[[value=yearly]:checked]/plans:hidden';
	const whenYearly = 'hidden group-has-[[value=yearly]:checked]/plans:block';

	function offers(plan: Plan): { offer: Offer; when: string }[] {
		if (plan.yearly)
			return [
				{ offer: plan.offer, when: whenMonthly },
				{ offer: plan.yearly, when: whenYearly }
			];
		return [{ offer: plan.offer, when: '' }];
	}

	const columns = $derived(
		plans.length === 4
			? 'sm:grid-cols-2 lg:grid-cols-4'
			: plans.length === 3
				? 'md:grid-cols-3'
				: 'sm:grid-cols-2'
	);

	const side = 'px-5 xl:px-7';
	// On a phone: the name's column, the price's column, and a row across both.
	const left = 'pr-2 pl-5 sm:pr-5 xl:px-7';
	const right = 'max-sm:col-start-2 max-sm:pr-5 max-sm:text-right sm:px-5 xl:px-7';
	const across = `${side} max-sm:col-span-2`;
	const choice =
		'flex min-h-10 flex-1 cursor-pointer items-center justify-center rounded-lg px-3 text-fine font-bold has-checked:bg-brand has-checked:text-white has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-brand';
</script>

<section id="plans" class="group/plans scroll-mt-20" aria-labelledby="plans-title">
	<div class="mb-4 flex flex-wrap items-center justify-between gap-x-6 gap-y-3 sm:min-h-11">
		<h2 id="plans-title" class="text-card font-bold max-sm:sr-only">Plans</h2>
		<fieldset class="flex w-full rounded-xl bg-white p-0.5 sm:w-52">
			<legend class="sr-only">Pay for a plan</legend>
			{#each [['monthly', 'Monthly'], ['yearly', 'Yearly']] as [value, label], i (value)}
				<label class={choice}
					><input
						type="radio"
						name="billing"
						{value}
						checked={i === 0}
						class="sr-only"
					/>{label}</label
				>
			{/each}
		</fieldset>
	</div>
	<div class="grid {columns}">
		{#each plans as plan, i (plan.name)}
			{@const shown = offers(plan)}
			{@const tone = tones[plan.tone]}
			<div
				id={plan.id}
				class="grid scroll-mt-20 grid-cols-[1fr_auto] sm:row-span-8 sm:grid-cols-1 sm:grid-rows-subgrid {tone.body}"
			>
				<p class="{side} py-2.5 text-fine font-bold max-sm:hidden {tone.strip}">
					{#each shown as { offer, when } (when)}
						<span class="block {when}">{offer.strip}</span>
					{/each}
				</p>
				<h3 class="{left} pt-4 text-card font-bold sm:pt-5 xl:pt-6">{plan.name}</h3>
				<div class="{left} flex text-copy text-brand/85 sm:min-h-12 sm:items-center sm:pt-2.5">
					{plan.for}
				</div>
				<div class="{right} pt-4 text-card font-[780] max-sm:row-start-1 sm:text-display">
					{#each shown as { offer, when } (when)}<p class={when}>{offer.amount}</p>{/each}
				</div>
				<div class="{right} text-copy font-semibold max-sm:row-start-2 sm:pt-2">
					{#each shown as { offer, when } (when)}<p class={when}>{offer.per}</p>{/each}
				</div>
				<div class="{across} pt-3.5 sm:pt-5">
					{#each shown as { offer, when } (when)}
						<div class={when}>
							<a
								href={offer.action.href}
								rel={offer.action.nofollow ? 'nofollow' : undefined}
								data-track={offer.action.track}
								class="{solid} w-full whitespace-nowrap sm:max-w-md">{offer.action.label}</a
							>
						</div>
					{/each}
				</div>
				<div class="{across} pt-2.5 text-fine text-brand/75 sm:pb-4">
					{#each shown as { offer, when } (when)}<p class={when}>{offer.note}</p>{/each}
				</div>
				<div class="{across} relative text-copy max-sm:mt-2 sm:pb-7">
					<!-- A checkbox, so the list opens before the page's script does. -->
					<input type="checkbox" id="{uid}-{i}" class="peer sr-only sm:hidden" />
					<label
						for="{uid}-{i}"
						class="flex min-h-12 cursor-pointer items-center justify-between border-t border-brand/20 font-semibold peer-focus-visible:outline-2 peer-focus-visible:outline-brand sm:hidden peer-checked:[&>[aria-hidden]]:rotate-45"
						><span>What’s included<span class="sr-only"> in {plan.name}</span></span><span
							aria-hidden="true"
							class="text-card leading-none font-normal">+</span
						></label
					>
					<!-- Also open when a link leads to a line of it. -->
					<div
						class="border-brand/20 max-sm:hidden max-sm:pt-1 max-sm:pb-5 max-sm:peer-checked:block max-sm:has-target:block sm:border-t sm:pt-5"
					>
						{#if plan.plus}<p class="mb-3 font-bold">{plan.plus}</p>{/if}
						<ul class="grid gap-x-8 gap-y-3 {plans.length < 3 ? 'lg:grid-cols-2' : ''}">
							{#each plan.gets as { name, what, href, id } (name)}
								<li {id} class="flex scroll-mt-20 gap-3">
									<svg
										class="mt-1 size-4.5 flex-none"
										viewBox="0 0 24 24"
										fill="none"
										aria-hidden="true"
									>
										<path
											d="M4 12.5 L10 18.5 L20 6.5"
											stroke="currentColor"
											stroke-width="3"
											stroke-linecap="round"
											stroke-linejoin="round"
										/>
									</svg>
									<div class="min-w-0">
										<p class="font-bold">
											{#if href}<a {href} class="underline underline-offset-4">{name}</a
												>{:else}{name}{/if}
										</p>
										<p class="text-brand/85">{what}</p>
									</div>
								</li>
							{/each}
						</ul>
						{#if plan.all}<p class="mt-4">
								<a href={plan.all.href} class={textLink}>{plan.all.text}</a>
							</p>{/if}
					</div>
				</div>
			</div>
		{/each}
	</div>
</section>
