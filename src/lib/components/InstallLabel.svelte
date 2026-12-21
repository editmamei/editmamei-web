<script lang="ts">
	// The words on a button that leads to /desktop/download. A phone or tablet can't install
	// Desktop: there the page offers the install link to open on a computer, so the button
	// says that instead.
	let { computer = 'Install free' }: { computer?: string } = $props();
</script>

<span class="phone:hidden">{computer}</span><span class="hidden phone:inline"
	>Get the install link</span
>
