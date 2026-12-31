<script lang="ts">
	import PageHero from '#lib/components/PageHero.svelte';
	import Seo from '#lib/components/Seo.svelte';
	import { CHAT_URL } from '#lib/links.ts';

	const link = 'font-semibold text-brand underline underline-offset-4';
	const h2 = 'mt-12 text-card font-bold text-brand first:mt-0';
	const text = 'mt-3 text-copy text-brand/85';
	const list = 'mt-4 grid gap-2.5 pl-5 text-copy text-brand/85';
</script>

<Seo
	title="Edit the photos on your computer from your phone"
	description="Turn on Remote control in Editmamei Desktop, share a folder, and edit those photos from Editmamei Chat or another AI app on any device."
	path="/desktop/remote"
/>

<PageHero
	narrow
	crumbs={[{ label: 'Editmamei Desktop', href: '/desktop' }, { label: 'Remote control' }]}
	title="Edit the photos on your computer from your phone"
	lede="You need Editmamei Pro, and Editmamei Desktop on a Windows PC or a Mac with Photoshop or PhotoCraft. The free trial of Pro includes it."
/>

<section class="bg-paper px-4 pt-10 pb-16 md:px-10 md:pt-14 md:pb-28">
	<div class="mx-auto max-w-[47rem]">
		<h2 class={h2}>Turn it on</h2>
		<ol class="{list} list-decimal">
			<li>
				In Editmamei Desktop, open Account and sign in with the email address you bought Pro with.
				Remote control then appears on the left. Open it.
			</li>
			<li>Add the folders your photos are in, and choose where finished photos are saved.</li>
			<li>
				Press Turn on. Your browser may open so you can sign in again. Use the same email address.
			</li>
			<li>
				On your phone, scan the code the app shows, or open {#if CHAT_URL}<a
						href={CHAT_URL}
						class={link}>Editmamei Chat</a
					>{:else}Editmamei Chat{/if}. Sign in with the same account, start a new chat and choose My
				computer. The first time, press Connect my computer and allow it.
			</li>
			<li>
				Say which photo, and what to do with it: “Open my newest photo and warm up the light.”
			</li>
		</ol>
		<p class={text}>
			The edits run in Photoshop, which starts by itself when it is closed, or in PhotoCraft, which
			is free. You choose which one on the same page of the app.
		</p>
		<p class={text}>
			You can close the app’s window. It keeps running, and its icon by the clock (in the menu bar
			on a Mac) shows that Remote control is on. Keep the computer awake: Windows and Mac computers
			stay awake by themselves while an edit runs, but can go to sleep between edits.
		</p>
		<p class={text}>
			On Windows and Mac, you can also have it turn on by itself each time you sign in to the
			computer. That switch is on the same page of the app, and it is off until you set it.
		</p>

		<h2 class={h2}>Send photos from your phone</h2>
		<p class={text}>
			In Editmamei Desktop, under Remote control, switch on Get photos you add. Then add a photo in
			the chat on your phone, and it is copied to your computer when the edit starts. Switch on Send
			finished photos too, and the finished one goes back to your account, where you can download it
			on your phone. It is saved on your computer either way.
		</p>
		<p class={text}>
			Your account keeps these photos for 24 hours, or in your photo storage if your plan has it.
		</p>

		<h2 id="cloud-photos" class="scroll-mt-20 {h2}">Your stored photos in the app</h2>
		<p class={text}>
			With a plan that has photo storage, open Cloud photos in Editmamei Desktop. It is the same
			page as in your browser, with your albums, search and the trash. Open a photo in your editor,
			download it, or drop photos on the page to add them, up to 100 MB each. In the app's chat, the
			cloud button adds one of them to your message.
		</p>

		<h2 id="file-explorer" class="scroll-mt-20 {h2}">See your photo storage in File Explorer</h2>
		<p class={text}>
			This needs Windows and a plan with photo storage. In Editmamei Desktop, open Cloud photos and
			press Turn on. Your photos show up as files, with a folder for each album. A photo is
			downloaded when you open it, and what you save in the folder goes to your account. Deleting a
			photo there moves it to the trash of your account, where it stays for 30 days.
		</p>

		<h2 class={h2}>What it costs</h2>
		<p class={text}>
			Remote control comes with <a href="/pricing#pro" class={link}>Editmamei Pro</a>, and so with
			Pro Plus and Pro Max. The edits on your computer take no credits, and there is a monthly limit
			on how many steps AI apps can take there. When you reach it, the AI app tells you when it
			starts again.{#if CHAT_URL}
				The AI in Editmamei Chat uses credits.{/if}
		</p>

		<h2 class={h2}>What an AI app can do</h2>
		<p class={text}>
			Search the folders you share by name, date and other photo details, see small pictures of the
			photos there, open them, look at previews, edit, and save new files in the one folder you
			chose. You can switch off previews, editing or saving.
		</p>

		<h2 class={h2}>What it can’t do</h2>
		<p class={text}>
			Open anything outside those folders, replace or delete your files, run programs or scripts,
			use GIMP, or turn Remote control on. Video, sound, relighting and recorded actions stay on the
			computer.
		</p>

		<h2 class={h2}>Stop an edit, or turn it off</h2>
		<p class={text}>
			Stop this edit ends the step that is running. Turn off ends everything. Both are in the app
			and on its icon by the clock. When you turn it off, a photo you were working on is kept with
			its layers, as a file whose name ends in “(unfinished)”.
		</p>

		<h2 class={h2}>Remove a computer</h2>
		<p class={text}>
			Press Forget this computer in the app, or Remove in your account settings if you don’t have
			the computer with you. It can’t connect again until you sign in on it.
		</p>
		<p class={text}>
			Up to five computers can have the photos in your account, and one of them at a time has Remote
			control. When you turn it on somewhere else, your AI apps ask you to sign in again, so none of
			them can work on the new one before you say so.
		</p>

		<p class="mt-12 text-copy text-brand/85">
			What leaves your computer while it is on is in
			<a href="/privacy#remote-control" class={link}>the privacy policy</a>.
		</p>
	</div>
</section>
