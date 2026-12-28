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
			/** The label follows the device: a phone can't install Desktop. */
			installs?: boolean;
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
		/** The bold line over the list: "Everything in Free, with:". */
		plus?: string;
		gets: { text: string; id?: string }[];
	}
</script>

<script lang="ts">
	import InstallLabel from '#lib/components/InstallLabel.svelte';
	import { solid } from '#lib/ui.ts';

	// Every plan as a card, from a list, so a plan is added or dropped on the page that lists them. Rows are shared
	// (subgrid), so prices, buttons and lists line up however the text wraps.
	let { plans }: { plans: Plan[] } = $props();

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
	const choice =
		'flex min-h-10 flex-1 cursor-pointer items-center justify-center rounded-lg px-3 text-fine font-bold has-checked:bg-brand has-checked:text-white has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-brand';
</script>

<section id="plans" class="group/plans scroll-mt-20" aria-labelledby="plans-title">
	<div class="mb-4 flex flex-wrap items-center justify-between gap-x-6 gap-y-3 sm:min-h-11">
		<h2 id="plans-title" class="text-card font-bold">Plans</h2>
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
		{#each plans as plan (plan.name)}
			{@const shown = offers(plan)}
			{@const tone = tones[plan.tone]}
			<div id={plan.id} class="row-span-8 grid scroll-mt-20 grid-rows-subgrid {tone.body}">
				<p class="{side} py-2.5 text-fine font-bold {tone.strip}">
					{#each shown as { offer, when } (when)}
						<span class="block {when}">{offer.strip}</span>
					{/each}
				</p>
				<h3 class="{side} pt-5 text-card font-bold xl:pt-6">{plan.name}</h3>
				<div class="{side} flex min-h-12 items-center pt-2.5 text-copy text-brand/85">
					{plan.for}
				</div>
				<div class="{side} pt-4 text-display font-[780]">
					{#each shown as { offer, when } (when)}<p class={when}>{offer.amount}</p>{/each}
				</div>
				<div class="{side} pt-2 text-copy font-semibold">
					{#each shown as { offer, when } (when)}<p class={when}>{offer.per}</p>{/each}
				</div>
				<div class="{side} pt-5">
					{#each shown as { offer, when } (when)}
						<div class={when}>
							<a
								href={offer.action.href}
								rel={offer.action.nofollow ? 'nofollow' : undefined}
								data-track={offer.action.track}
								class="{solid} w-full max-w-md whitespace-nowrap"
								>{#if offer.action.installs}<InstallLabel />{:else}{offer.action.label}{/if}</a
							>
						</div>
					{/each}
				</div>
				<div class="{side} pt-2.5 pb-4 text-fine text-brand/75">
					{#each shown as { offer, when } (when)}<p class={when}>{offer.note}</p>{/each}
				</div>
				<div class="{side} pb-7 text-copy">
					<div class="border-t border-brand/20 pt-5">
						{#if plan.plus}<p class="mb-3 font-bold">{plan.plus}</p>{/if}
						<ul class="grid gap-x-8 gap-y-3 {plans.length < 3 ? 'lg:grid-cols-2' : ''}">
							{#each plan.gets as { text, id } (text)}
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
									{text}
								</li>
							{/each}
						</ul>
					</div>
				</div>
			</div>
		{/each}
	</div>
</section>
