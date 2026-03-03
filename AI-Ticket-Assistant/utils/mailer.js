import nodemailer from 'nodemailer';
import dotenv from 'dotenv';

dotenv.config();

export const sendEmail = async (to, subject, text) => {
    try 
    {
        const transporter = nodemailer.createTransport({  // first of all we have to set that who is sending?
            host: process.env.MAILTRAP_SMTP_HOST,
            port: process.env.MAILTRAP_SMTP_PORT,
            auth: {
                user: process.env.MAILTRAP_SMTP_USER,
                pass: process.env.MAILTRAP_SMTP_PASSWORD
            }
        });
        const info = await transporter.sendMail({
            from: 'Inngest TMS',
            to,
            subject,
            text,
        });
        console.log("msg sent:",info.messageId)
        return info;
    } 
    catch (error) {
        console.log(error);
        throw error;  // why throw? *****
    }
}
/*
This function is responsible for sending an email from your app using Nodemailer and Mailtrap.

📌 1. Importing Nodemailer
import nodemailer from 'nodemailer';
You are bringing the email-sending library into your project.
Without this → Node.js cannot send emails.

📌 2. Creating a reusable email function
export const sendEmail = async (to, subject, text) => {
You made a function that can be used anywhere in your app.
Parameter	Meaning
to	Receiver email address
subject	Email title
text	Email body content

So anywhere you call:
sendEmail("user@gmail.com", "Ticket Created", "Your ticket is received");

Email gets sent.

📌 3. Creating the transporter (MOST IMPORTANT PART)
const transporter = nodemailer.createTransport({
    host: process.env.MAILTRAP_SMTP_HOST,
    port: process.env.MAILTRAP_SMTP_PORT,
    auth: {
        user: process.env.MAILTRAP_SMTP_USER,
        pass: process.env.MAILTRAP_SMTP_PASSWORD
    }
});

This sets up connection to the email server (Mailtrap).

You are saying:
“Nodemailer, use THIS server and THESE credentials to send emails.”

All values come from .env:

Variable	Meaning
MAILTRAP_SMTP_HOST	Mailtrap server address
MAILTRAP_SMTP_PORT	Port number
MAILTRAP_SMTP_USER	Your Mailtrap username
MAILTRAP_SMTP_PASSWORD	Your Mailtrap password

So transporter = connection between your app and Mailtrap.

📌 4. Sending the email
const info = await transporter.sendMail({
    from: 'Inngest TMS',
    to,
    subject,
    text,
});


Now the email is actually sent.

Field	Meaning
from	Sender name
to	Receiver
subject	Title
text	Message

Mail goes → Nodemailer → Mailtrap inbox.

📌 5. Logging success
console.log("msg sent:", info.messageId)

If email succeeds, it prints a unique message ID.
Helps in debugging.

📌 6. Error handling
} catch (error) {
    console.log(error);
    throw error;
}
If email fails:
Error is printed
Error is sent back to calling function
So your app knows email didn't send.

🔄 Full Flow in One Line
Your app calls sendEmail() → Nodemailer connects to Mailtrap → Email delivered to test inbox.
*/