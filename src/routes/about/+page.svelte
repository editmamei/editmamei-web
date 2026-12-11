<script lang="ts">
	import PageHero from '#lib/components/PageHero.svelte';
	import Seo from '#lib/components/Seo.svelte';

	const link = 'font-semibold text-brand underline underline-offset-2';
</script>

<Seo
	title="About Editmamei"
	description="Editmamei, a registered trade name of EMBD Artifacts LLC of Maryland, makes AI photo editing that works through real editors like Photoshop and GIMP."
	path="/about"
/>

<PageHero
	eyebrow="About"
	title="About Editmamei"
	lede="AI orchestration, not generation. Your AI plans the edit, and real editing tools carry it out, on layers you can keep editing."
/>

<section class="bg-paper px-4 py-14 md:py-20">
	<div class="mx-auto max-w-3xl space-y-14 text-[16px] leading-relaxed text-neutral-700">
		<div>
			<h2 class="text-2xl font-bold text-brand">Why Editmamei exists</h2>
			<p class="mt-4">
				Most new AI photo tools are generative. You hand a model your image and it hands back a new
				picture that resembles it. For plenty of work that trade is fine. Photography is different:
				a finished image belongs to the photographer twice over, once when they clicked the shutter,
				and again through every choice made in the edit.
			</p>
			<p class="mt-4">
				Editmamei takes the other path. You describe the change the way you'd brief another editor,
				your AI plans it, and the editor's own tools carry it out. What comes back is a working
				file, not an export from a model: adjustments on their own layers, masks you can repaint,
				every step still yours to tune.
			</p>
		</div>

		<div>
			<h2 class="text-2xl font-bold text-brand">What we make</h2>
			<dl class="mt-4 divide-y divide-[#ddd6c4] border-y border-[#ddd6c4]">
				<div class="py-5">
					<dt class="font-bold text-neutral-900">
						<a href="/desktop" class={link}>Editmamei Desktop</a>
					</dt>
					<dd class="mt-1">
						An app for Windows, Mac and Linux: your AI edits photos in Photoshop or GIMP, then makes
						the layouts, video and sound.
					</dd>
				</div>
				<div class="py-5">
					<dt class="font-bold text-neutral-900">
						<a href="/engine" class={link}>Editmamei Engine</a>
					</dt>
					<dd class="mt-1">
						The Photoshop and GIMP MCP server. Add it to Claude Code, Cursor and other MCP apps, and
						your AI edits on your computer, in layers you can keep editing.
					</dd>
				</div>
				<div class="py-5">
					<dt class="font-bold text-neutral-900">
						<a href="/connect" class={link}>Editmamei Connect</a>
					</dt>
					<dd class="mt-1">
						Add Connect to Claude, ChatGPT or another AI app. Send a photo from your phone, say what
						you want, and get it back edited.
					</dd>
				</div>
			</dl>
		</div>

		<div>
			<h2 class="text-2xl font-bold text-brand">The company</h2>
			<p class="mt-4">
				Editmamei is a registered trade name (DBA) of EMBD Artifacts LLC, a limited liability
				company registered in Maryland, United States.
			</p>
			<dl class="mt-6 divide-y divide-[#ddd6c4] border-y border-[#ddd6c4]">
				<div class="grid gap-1 py-4 sm:grid-cols-[12rem_1fr]">
					<dt class="font-bold text-neutral-900">Legal name</dt>
					<dd>EMBD Artifacts LLC</dd>
				</div>
				<div class="grid gap-1 py-4 sm:grid-cols-[12rem_1fr]">
					<dt class="font-bold text-neutral-900">Doing business as</dt>
					<dd>Editmamei</dd>
				</div>
				<div class="grid gap-1 py-4 sm:grid-cols-[12rem_1fr]">
					<dt class="font-bold text-neutral-900">Registered in</dt>
					<dd>Maryland, United States</dd>
				</div>
				<div class="grid gap-1 py-4 sm:grid-cols-[12rem_1fr]">
					<dt class="font-bold text-neutral-900">Website</dt>
					<dd><a href="/" class={link}>editmamei.com</a></dd>
				</div>
				<div class="grid gap-1 py-4 sm:grid-cols-[12rem_1fr]">
					<dt class="font-bold text-neutral-900">Contact</dt>
					<dd>
						<a href="mailto:support@editmamei.com" class={link}>support@editmamei.com</a>, or see
						the
						<a href="/contact" class={link}>contact page</a>
					</dd>
				</div>
				<div class="grid gap-1 py-4 sm:grid-cols-[12rem_1fr]">
					<dt class="font-bold text-neutral-900">Security</dt>
					<dd>
						<a href="mailto:security@editmamei.com" class={link}>security@editmamei.com</a>
					</dd>
				</div>
			</dl>
		</div>

		<p class="text-[14px] text-neutral-500">
			Editmamei is an independent product, not affiliated with Adobe.
		</p>
	</div>
</section>
