<script lang="ts">
	import Prose from './Prose.svelte';
</script>

<Prose>
	<p>
		Editmamei Chat edits your photos in the browser. You sign in with your Editmamei account, the
		editing runs on Connect, and the AI answers come through Editmamei AI. So
		<a href="#connect">Connect's chapter</a> covers your account, your photos and your credits, and this
		one covers the conversation.
	</p>

	<h3 id="chat-ai">What goes to the AI model</h3>
	<p>
		Each time the AI answers, it gets the conversation so far: what you wrote, its own replies, the
		editing steps and what they returned, and the newest previews of your photo. Which company runs
		the model depends on the one you pick in the message box:
	</p>
	<ul>
		<li>
			<strong>Claude Haiku</strong> is run by Anthropic. Under its commercial terms, Anthropic does not
			use the conversation to train its models, and it deletes it within 30 days. If its safety systems
			flag something, it can keep that for up to two years.
		</li>
		<li>
			<strong>Inkling</strong> is run by Cloudflare for us. When it is busy, another open model that Cloudflare
			runs may answer instead. Cloudflare does not train models on the conversation, does not share it
			with other customers, and does not keep it once the answer is given. To answer the next message
			faster, it may hold a processed form of the conversation's opening for a while.
		</li>
	</ul>
	<p>The full photo is never sent to the model, only previews of it.</p>

	<h3 id="chat-keep">What we keep, and for how long</h3>
	<ul>
		<li>
			<strong>The chat you have open.</strong> Your messages, the replies, the steps, the previews and
			your sign-in are held on our server so an edit goes on when you close the tab or lock your phone.
			They are deleted 24 hours after you last use the chat, and at once when you sign out. Starting a
			new chat deletes the conversation before it. We don't read it, and we don't keep a copy to improve
			the AI.
		</li>
		<li>
			<strong>Past chats</strong> are kept in your own browser, not on our server: the newest 50, with
			their previews. Delete one, or all of them, on the Past chats page, or turn saving off there. Signing
			out deletes them.
		</li>
		<li>
			<strong>One cookie</strong>, for up to 7 days. It holds a random number that ties your browser
			to its own chat. The chat can't work without it.
		</li>
		<li>
			<strong>Counts.</strong> How many times the page was opened, how many people signed in, how many
			chats, downloads and clicks on Buy credits there were each day, and what the AI models cost us.
			For each edit, when it was, how it ended, the model, and how many steps, how much time and how much
			money it took, for the newest 5,000 edits by everyone. None of it says who you are or what you wrote.
		</li>
	</ul>
	<p>
		We use your IP address to slow down anyone who sends too much at once. The chat doesn't store
		it. Its logs hold the same facts as the counts, for 7 days.
	</p>
</Prose>
