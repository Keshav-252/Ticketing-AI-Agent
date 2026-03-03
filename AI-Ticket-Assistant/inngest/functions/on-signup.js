import {inngest} from '../client.js';
import User from "../../models/user.js"
import { NonRetriableError } from 'inngest';
import { sendEmail } from '../../utils/mailer.js';

//🧠 What this code is for
//When someone signs up → this runs in the background and sends them a welcome email.

export const onUserSignup=inngest.createFunction( // 
    {id:"on-user-signup",retries:2},
    {event:"user/signup"},
    async ({event,step})=>
        {
        try{
            const {email}=event.data

            await step.run("get-user-email",async()=>{
                const userObject=await User.findOne({email});
                if(!userObject)
                    throw new NonRetriableError("User no longer exists in our database");
            })

            await step.run("send-welcome-email",async () => {
                const subject=`welcome to the app` 
                const message=`hi,
                \n\n
                Thanks for signing up. We're glad to have you onboard!
                `
                await sendEmail(email,subject,message)
            })

            return {success:true}

        } catch(error)
        {
            console.error("Error running step",error.message);
            return {success:false}
        }
    }
)

/*
📦 First imports
import { inngest } from '../client';
import User from "../../models/user.js"
import { NonRetriableError } from 'inngest';
import { sendEmail } from '../../utils/mailer.js';

Thing	Meaning
inngest	Tool that runs background jobs
User	Your database model
NonRetriableError	Special error → don’t retry
sendEmail	Function to send email

🚀 Creating the workflow
export const onUserSignup = inngest.createFunction(

You are telling Inngest:
“I want to create a background task.”

⚙️ Settings
{id:"on-user-signup", retries:2},

Name of this task = "on-user-signup"
If something fails → try 2 more times

🎯 When should it run?
{event:"user/signup"},

This runs when this event is sent:
inngest.send({ name: "user/signup", data: { email } });

🧠 Main work starts
async ({event, step}) => {

Inngest gives:
event → data (like email)
step → used to create safe steps

🧩 Step 1: Find the user
const {email}=event.data
Gets email from event.

const user = await step.run("get-user-email", async () => {
    const userObject =await User.findOne({email});
This step:
✔ Looks in database
✔ Is saved in Inngest dashboard
✔ Can retry

If user not found
if(!userObject)
  throw new NonRetriableError("User no longer exists");
Means:
Stop trying. This cannot be fixed.

📧 Step 2: Send Email
await step.run("send-welcome-email", async () => {
Second safe step.
await sendEmail(user.email,subject,message)
If email fails → Inngest retries.

✅ If everything works
return {success:true}

❌ If something breaks
catch(error){
  console.error("Error running step",error.message);
  return {success:false}
}
Logs error but prevents crash.
*/

/*
why we are performing get user email step as we know user is just being creted before firing the event?

Short answer:
Yes, technically it feels unnecessary — but it’s done for reliability and safety.

🧠 You are thinking like this:
Signup API → User created → Event sent

So obviously user exists… right? 🤔
⚠️ But in real systems, things can break between these steps
That’s why this check exists.

🧩 Key concept: Events are not the source of truth

The database is.
So workflow re-checks DB instead of trusting event data.
*/

/*
const user = await step.run("get-user-email", async () => {
  const userObject = await User.findOne({ email });
  if (!userObject)
    throw new NonRetriableError("User no longer exists in our database");
  return userObject;
});
👉 What will user contain?
user will contain whatever you return inside step.run().
Here you return:
return userObject;
So:
✅ user = the User document from your database.

🧠 Simple rule
step.run() behaves like a normal async function — it returns the value from inside.
*/