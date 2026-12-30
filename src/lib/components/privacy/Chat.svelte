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
		the model depends on the one shown in the message box. A new chat starts on Claude Haiku, and
		you can pick another one there:
	</p>
	<ul>
		<li>
			<strong>Claude Haiku</strong> is made by Anthropic. We reach it through Cloudflare, with zero
			data retention on: the conversation isn't stored once the model has answered. Anthropic may
			still keep one where the law requires it, or if its safety systems flag it.
			<a
				href="https://platform.claude.com/docs/en/manage-claude/api-and-data-retention"
				rel="noopener noreferrer">Its data retention page</a
			> says for how long.
		</li>
		<li>
			<strong>GPT-6 Luna</strong> is made by OpenAI. We reach it through Cloudflare, with zero data
			retention on: the conversation isn't stored once the model has answered. OpenAI may still keep
			something where the law requires it, and it keeps a picture that its safety check flags as
			possible child sexual abuse, so that a person can review it.
			<a href="https://developers.openai.com/api/docs/guides/your-data" rel="noopener noreferrer"
				>Its data controls page</a
			> says more.
		</li>
		<li>
			<strong>Inkling</strong> is run by Cloudflare for us. See
			<a
				href="https://developers.cloudflare.com/workers-ai/platform/data-usage/"
				rel="noopener noreferrer">how Cloudflare handles data for its AI</a
			>.
		</li>
	</ul>
	<p>
		We send the conversation to those companies only to get your answer. How they handle it is set
		by their own policies, linked above. When a chat works on your own computer, the model gets the
		same things from there: the steps, what they returned, and the newest previews. The full photo
		is never sent to the model, only previews of it. A photo you add for a chat on your computer
		goes to your account first, and your computer copies it from there.
	</p>
	<p>
		When a chat saves a photo on your computer, it also gets a preview of the finished photo, at
		most 1024 pixels on the long side, to show you. That preview goes to the model too. This does
		not happen if you switched previews off.
	</p>

	<h3 id="chat-keep">What we keep, and for how long</h3>
	<ul>
		<li>
			<strong>The chat you have open.</strong> Your messages, the replies, the steps, the previews and
			your sign-ins are held on our server so an edit goes on when you close the tab or lock your phone.
			So are the figures your account shows: the credits you have left and what this month took. They
			are deleted 24 hours after you last use the chat, and at once when you sign out. Starting a new
			chat deletes the conversation before it. We don't read it, and we don't keep a copy to improve the
			AI.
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
