<script lang="ts" module>
	import type { Expert } from '#lib/components/ExpertIcon.svelte';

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
		tone: 'celadon' | 'lime' | 'ochre' | 'terracotta' | 'sage' | 'deep';
		/** Who it is for. A card with sizes shows its sizes here instead. */
		for?: string;
		offer: Offer;
		/** What the card shows when the page's switch is on Yearly. Without it, the card stays as it is. */
		yearly?: Offer;
		/** Sizes picked in the card itself, up to three. The first is `offer`. */
		sizes?: { legend: string; labels: string[]; more: Offer[] };
		/** The experts that come with it, over the list. */
		team?: { title: string; experts: Expert[] };
		/** The bold line over the list: "Everything in Free, plus:". */
		plus?: string;
		gets: { text: string; id?: string }[];
	}

	export interface PlanGroup {
		id: string;
		title: string;
		plans: Plan[];
		/** Comes first on a phone. */
		phoneFirst?: boolean;
	}
</script>

<script lang="ts">
	import ExpertIcon from '#lib/components/ExpertIcon.svelte';
	import InstallLabel from '#lib/components/InstallLabel.svelte';
	import { solid } from '#lib/ui.ts';

	// Every plan and pack as a card, from a list, so a plan is added or dropped on the page that lists them. Up to four
	// cards make one row, each group beside the next; with more, each group takes the full width and its own row. Rows
	// are shared (subgrid), so prices, buttons and lists line up however the text wraps.
	let { groups }: { groups: PlanGroup[] } = $props();

	const count = $derived(groups.reduce((n, g) => n + g.plans.length, 0));
	const beside = $derived(groups.length === 2 && count <= 4);
	const switchAt = $derived(groups.findIndex((g) => g.plans.some((p) => p.yearly)));

	const tones = {
		celadon: { strip: 'bg-celadon', body: 'bg-white' },
		lime: { strip: 'bg-brand-deep text-accent', body: 'bg-accent/45' },
		ochre: { strip: 'bg-ochre/55', body: 'bg-white' },
		terracotta: { strip: 'bg-terracotta-ink text-white', body: 'bg-terracotta/15' },
		sage: { strip: 'bg-brand text-white', body: 'bg-celadon/45' },
		deep: { strip: 'bg-terracotta-ink text-white', body: 'bg-ochre/35' }
	};

	// Whole class names, so the build finds them. Radio buttons and CSS do the switching, so it works before the
	// page's script does.
	const whenMonthly = 'group-has-[[value=yearly]:checked]/plans:hidden';
	const whenYearly = 'hidden group-has-[[value=yearly]:checked]/plans:block';
	const whenSize = [
		'hidden group-has-[[value=size-1]:checked]/card:block',
		'hidden group-has-[[value=size-2]:checked]/card:block',
		'hidden group-has-[[value=size-3]:checked]/card:block'
	];

	function offers(plan: Plan): { offer: Offer; when: string }[] {
		if (plan.sizes)
			return [plan.offer, ...plan.sizes.more].map((offer, i) => ({ offer, when: whenSize[i] }));
		if (plan.yearly)
			return [
				{ offer: plan.offer, when: whenMonthly },
				{ offer: plan.yearly, when: whenYearly }
			];
		return [{ offer: plan.offer, when: '' }];
	}

	function columns(plans: number): string {
		if (beside || plans === 2) return 'sm:grid-cols-2';
		if (plans === 3) return 'md:grid-cols-3';
		if (plans === 4) return 'sm:grid-cols-2 lg:grid-cols-4';
		return 'sm:grid-cols-2 lg:grid-cols-3';
	}

	const side = 'px-5 xl:px-7';
	const choice =
		'flex min-h-10 flex-1 cursor-pointer items-center justify-center rounded-lg px-3 text-fine font-bold has-checked:bg-brand has-checked:text-white has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-brand';
</script>

{#snippet choices(legend: string, name: string, options: { value: string; label: string }[])}
	<fieldset class="flex w-full rounded-xl bg-white p-0.5">
		<legend class="sr-only">{legend}</legend>
		{#each options as { value, label }, i (value)}
			<label class={choice}
				><input type="radio" {name} {value} checked={i === 0} class="sr-only" />{label}</label
			>
		{/each}
	</fieldset>
{/snippet}

<div class="group/plans grid gap-10 {beside ? 'lg:grid-cols-2 lg:gap-x-5 lg:gap-y-0' : ''}">
	{#each groups as group, g (group.id)}
		<section
			id={group.id}
			aria-labelledby="{group.id}-title"
			class="scroll-mt-20 {group.phoneFirst ? 'phone:order-first' : ''} {beside
				? 'lg:row-span-9 lg:grid lg:grid-rows-subgrid'
				: ''}"
		>
			<div class="mb-4 flex flex-wrap items-center justify-between gap-x-6 gap-y-3 sm:min-h-11">
				<h2 id="{group.id}-title" class="text-card font-bold">{group.title}</h2>
				{#if g === switchAt}
					<div class="w-full sm:w-52">
						{@render choices('Pay for a plan', 'billing', [
							{ value: 'monthly', label: 'Monthly' },
							{ value: 'yearly', label: 'Yearly' }
						])}
					</div>
				{/if}
			</div>
			<div
				class="grid {columns(group.plans.length)} {beside
					? 'lg:row-span-8 lg:grid-rows-subgrid'
					: ''}"
			>
				{#each group.plans as plan (plan.name)}
					{@const shown = offers(plan)}
					{@const tone = tones[plan.tone]}
					<div
						id={plan.id}
						class="group/card row-span-8 grid scroll-mt-20 grid-rows-subgrid {tone.body}"
					>
						<p class="{side} py-2.5 text-fine font-bold {tone.strip}">
							{#each shown as { offer, when } (when)}
								<span class="block {when}">{offer.strip}</span>
							{/each}
						</p>
						<h3 class="{side} pt-5 text-card font-bold xl:pt-6">{plan.name}</h3>
						<div class="{side} flex min-h-12 items-center pt-2.5 text-copy text-brand/85">
							{#if plan.sizes}
								{@render choices(
									plan.sizes.legend,
									`size-${plan.name}`,
									plan.sizes.labels.map((label, i) => ({ value: `size-${i + 1}`, label }))
								)}
							{:else}
								{plan.for}
							{/if}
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
								{#if plan.team}
									<div class="mb-5 rounded-xl bg-brand-deep p-3.5 text-paper">
										<p class="text-copy font-bold text-white">{plan.team.title}</p>
										<ul
											class="mt-3 grid grid-cols-[repeat(auto-fit,minmax(6rem,1fr))] gap-x-1.5 gap-y-2"
										>
											{#each plan.team.experts as expert (expert)}
												<li class="flex items-center gap-1 text-fine">
													<ExpertIcon {expert} class="size-7" /><span class="capitalize"
														>{expert}</span
													>
												</li>
											{/each}
										</ul>
									</div>
								{/if}
								{#if plan.plus}<p class="mb-3 font-bold">{plan.plus}</p>{/if}
								<ul
									class="grid gap-x-8 gap-y-3 {!beside && group.plans.length < 3
										? 'lg:grid-cols-2'
										: ''}"
								>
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
	{/each}
</div>
