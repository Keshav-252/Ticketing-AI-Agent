import { Inngest } from "inngest";

export const inngest=new Inngest({id:"ticketing-system"});

/*
🧠 What this means in easy words

You are saying:
“I want to connect my app to Inngest and name my project ticketing-system.”
That’s it.

🔹 Line 1
import { Inngest } from "inngest";
You are bringing the Inngest tool into your project so you can use its features (events, background jobs, workflows).

🔹 Line 2
new Inngest({ id: "ticketing-system" });
This creates your Inngest app instance.

The id is just:
Your project name inside Inngest
Used to organize events and workflows

🔹 Line 3
export const inngest = ...
This allows other files to use it:
import { inngest } from "./client";

Now you can:
Send events
Create workflows
Run background jobs
*/

/*
Why Inngest?

Inngest is used to handle slow, important, background work safely — without breaking your main server.

🎯 Problem Without Inngest
Imagine this:

User signs up →
You must:
Save user in DB
Send email
Call AI
Upload file
Process PDF

If you do all this directly in the API:

await sendEmail()
await geminiCall()
await uploadToCloud()

❌ Problems:

Server waits too long → timeout
If AI fails → whole request fails
No automatic retries
User waits… waits… waits…
Server can crash

⚡ With Inngest

Instead:
User signs up → Send EVENT → Done
Now Inngest handles the heavy work in background.
*/