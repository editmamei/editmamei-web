<script lang="ts">
	import Prose from './Prose.svelte';
</script>

<!-- True to the service's code (editmamei-ai: src/app.ts, payer.ts, claude.ts, transcripts.ts). -->
<Prose>
	<p>
		Editmamei AI is our own AI service. It answers in Editmamei Chat, and people we invited to its
		test can choose it in Editmamei Desktop. It never touches your photos itself: it sees what the
		app sends it.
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
		It is optional, and by invitation. We give each person who tests it a key and a balance. When
		you choose it for a chat, each request carries the conversation so far: your messages, the
		replies and the thinking behind them, the tools the AI can use and what they returned, which can
		include file paths, layer names, measurements and document details. When previews are on, the
		newest preview of your photo goes too. The model is run by Cloudflare for us, under Cloudflare's
		own policy (linked above, beside Inkling).
	</p>
	<p>We keep:</p>
	<ul>
		<li>
			<strong>Your test account:</strong> the name we gave it, your balance, and a one-way fingerprint
			of your key. Never the key itself.
		</li>
		<li>
			<strong>For each request:</strong> when it was, what it cost, which model answered, and how much
			text went in and out. Our logs hold the same facts for 7 days, and whether the request worked.
		</li>
		<li>
			<strong>Conversations from before this policy.</strong> Until this policy took effect we kept test
			conversations for 90 days, to make the edits better. We have stopped. The ones already kept are
			still deleted 90 days after they were saved, only we can see them, and they are never used to train
			AI models.
		</li>
	</ul>
	<p>
		Ask us, and we delete your test account with its history and any conversations left. When the
		test ends, we delete all of them.
	</p>
</Prose>
