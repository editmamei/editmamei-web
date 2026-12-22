<script lang="ts">
	import Seo from '#lib/components/Seo.svelte';
	import { CHAT_URL } from '#lib/links.ts';

	const link = 'font-semibold text-brand underline underline-offset-4';
</script>

<Seo
	title="About Editmamei"
	description="Editmamei, a registered trade name of EMBD Artifacts LLC of Maryland, makes AI photo editing that works through real editors: Photoshop, GIMP and PhotoCraft."
	path="/about"
/>

<section class="bg-paper px-4 pt-10 pb-16 md:px-10 md:pt-14 md:pb-28">
	<div class="mx-auto max-w-[47rem] space-y-14 text-copy text-brand/85">
		<h1 class="text-section font-bold text-brand">About Editmamei</h1>
		<div>
			<h2 class="text-card font-bold text-brand">Why Editmamei exists</h2>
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
			<h2 class="text-card font-bold text-brand">What we make</h2>
			<dl class="mt-4 divide-y divide-brand/20 border-y border-brand/20">
				<div class="py-5">
					<dt class="font-bold text-brand">
						<a href="/desktop" class={link}>Editmamei Desktop</a>
					</dt>
					<dd class="mt-1">
						The full set of AI tools, on your computer: photos in Photoshop, GIMP or PhotoCraft,
						then design, video and sound. For Windows, Mac and Linux.
					</dd>
				</div>
				<div class="py-5">
					<dt class="font-bold text-brand">
						<a href="/engine" class={link}>Editmamei Engine</a>
					</dt>
					<dd class="mt-1">
						The <a href="/photoshop-mcp-server" class={link}>Photoshop MCP server</a>, with GIMP and
						PhotoCraft. Add it to Claude Code, Cursor and other MCP apps, and your AI edits on your
						computer, in layers you can keep editing.
					</dd>
				</div>
				<div class="py-5">
					<dt class="font-bold text-brand">
						<a href="/connect" class={link}>Editmamei Connect</a>
					</dt>
					<dd class="mt-1">
						Add Connect to Claude, ChatGPT or another AI app. Send a photo from your phone, say what
						you want, and get it back edited.
					</dd>
				</div>
				{#if CHAT_URL}
					<div class="py-5">
						<dt class="font-bold text-brand">
							<a href={CHAT_URL} data-track="about-chat" class={link}>Editmamei Chat</a>
						</dt>
						<dd class="mt-1">
							Edit a photo in your browser, with nothing to set up. It uses your Connect account.
						</dd>
					</div>
				{/if}
			</dl>
		</div>

		<div>
			<h2 class="text-card font-bold text-brand">The company</h2>
			<p class="mt-4">
				Editmamei is a registered trade name (DBA) of EMBD Artifacts LLC, a limited liability
				company registered in Maryland, United States.
			</p>
			<dl class="mt-6 divide-y divide-brand/20 border-y border-brand/20">
				<div class="grid gap-1 py-4 sm:grid-cols-[12rem_1fr]">
					<dt class="font-bold text-brand">Legal name</dt>
					<dd>EMBD Artifacts LLC</dd>
				</div>
				<div class="grid gap-1 py-4 sm:grid-cols-[12rem_1fr]">
					<dt class="font-bold text-brand">Doing business as</dt>
					<dd>Editmamei</dd>
				</div>
				<div class="grid gap-1 py-4 sm:grid-cols-[12rem_1fr]">
					<dt class="font-bold text-brand">Registered in</dt>
					<dd>Maryland, United States</dd>
				</div>
				<div class="grid gap-1 py-4 sm:grid-cols-[12rem_1fr]">
					<dt class="font-bold text-brand">Website</dt>
					<dd><a href="/" class={link}>editmamei.com</a></dd>
				</div>
				<div class="grid gap-1 py-4 sm:grid-cols-[12rem_1fr]">
					<dt class="font-bold text-brand">Contact</dt>
					<dd>
						<a href="mailto:support@editmamei.com" class={link}>support@editmamei.com</a>, or see
						the
						<a href="/contact" class={link}>contact page</a>
					</dd>
				</div>
				<div class="grid gap-1 py-4 sm:grid-cols-[12rem_1fr]">
					<dt class="font-bold text-brand">Security</dt>
					<dd>
						<a href="mailto:security@editmamei.com" class={link}>security@editmamei.com</a>
					</dd>
				</div>
			</dl>
		</div>

		<p class="text-fine text-brand/75">
			Editmamei is an independent product, not affiliated with Adobe.
		</p>
	</div>
</section>
