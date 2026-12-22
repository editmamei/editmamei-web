<script lang="ts">
	// The logo's ring and spark, very large and faint, behind the home page's
	// first screen. It passes above the name and off both sides, so it never runs
	// behind text. Two drawings, because the gap and the spark have to land inside
	// a phone screen as well as a wide one. A short window lifts the wide one with the name.
	const drawings = [
		{
			at: 'top-[-23px] size-[900px] min-[500px]:top-[calc(8px-10.45vw)] min-[500px]:size-[209vw] md:hidden',
			gap: [123.3, 13.1],
			spark: [131.6, 16],
			r: 5,
			w: 0.5
		},
		{
			at: 'top-[-58px] hidden size-[1900px] md:block md:max-xl:top-[-28px] md:max-lg:size-[169vw] lg:max-xl:size-[1500px] [@media(max-height:860px)]:top-[-70px]',
			gap: [148, 23.5],
			spark: [154, 29.5],
			r: 4.6,
			w: 0.4
		}
	];

	/** The logo's four-point spark: center and reach, in the drawing's units. */
	function sparkPath([x, y]: number[], r: number) {
		const k = r * 0.12;
		return `M ${x} ${y - r} Q ${x + k} ${y - k} ${x + r} ${y} Q ${x + k} ${y + k} ${x} ${y + r} Q ${x - k} ${y + k} ${x - r} ${y} Q ${x - k} ${y - k} ${x} ${y - r} Z`;
	}
</script>

{#each drawings as d (d.at)}
	<svg
		viewBox="0 0 200 200"
		fill="none"
		aria-hidden="true"
		class="pointer-events-none absolute left-1/2 max-w-none -translate-x-1/2 {d.at}"
	>
		<path
			d="M {d.gap[0]} {d.gap[1]} A 90 90 0 1 0 183 65"
			class="stroke-celadon/35"
			stroke-width={d.w}
			stroke-linecap="round"
		/>
		<path d={sparkPath(d.spark, d.r)} class="fill-celadon" />
	</svg>
{/each}
