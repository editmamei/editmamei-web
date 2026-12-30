<script lang="ts">
	import Prose from './Prose.svelte';
</script>

<!-- True to the service's code (editmamei-ai: src/app.ts, payer.ts, claude.ts, transcripts.ts). -->
<Prose>
	<p>
		Editmamei AI is our own AI service. It answers in Editmamei Chat, and in Editmamei Desktop when
		you sign in there. It never touches your photos itself: it sees what the app sends it.
	</p>

	<h3 id="ai-chat">In Editmamei Chat</h3>
	<p>
		It passes your conversation to the model and the answer back, as
		<a href="#chat">the chapter above</a> describes, and keeps neither. It asks Connect whether your credits
		cover the answer, and Connect takes them. What it notes for itself is the model, how much text went
		in and out, and what the answer cost us, with nothing that says whose it was.
	</p>

	<h3 id="ai-desktop">In Editmamei Desktop</h3>
	<p>
		It is optional. Signing in to your Editmamei account in the app adds it to the chat, and your
		credits pay for its answers. If the chat has no AI provider that works yet, signing in also
		picks it. You can pick another one at any time.
	</p>
	<p>
		Each request carries the conversation so far: your messages, the photos and files you attach,
		the replies and the thinking behind them, the tools the AI can use and what they returned, which
		can include file paths, layer names, measurements and document details. When previews are on,
		the newest previews of your photo go too. The app also sends your sign-in, so Connect can check
		your credits and take them, and its version number.
	</p>
	<p>
		Which company runs the model depends on the one you pick at the top of the chat: Claude Haiku is
		made by Anthropic, GPT-6 Luna is made by OpenAI, and Inkling is run by Cloudflare for us. How
		each one handles the conversation is described <a href="#chat">above</a>. We send them the
		conversation only to get your answer, and we keep none of it. What we note for ourselves is the
		same as for Editmamei Chat, with nothing that says whose it was.
	</p>
	<p>
		<strong>If you have a test key from us:</strong> it works until the test ends. For a test key we keep
		the name we gave the test account, its balance, a one-way fingerprint of the key (never the key itself),
		and for each request when it was, what it cost, which model answered, and how much text went in and
		out. Conversations kept before this policy are deleted 90 days after they were saved. Ask us, and
		we delete your test account with its history and any conversations left. When the test ends, we delete
		all of them.
	</p>
</Prose>
