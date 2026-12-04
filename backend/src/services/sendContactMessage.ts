import { sendEmail, SendEmailOptions } from "@common/sendEmail";

const PROJECT_INBOX = "rakgew@gmail.com";
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export type ContactMessage = {
	name?: string;
	email?: string;
	message?: string;
};

export type ContactDelivery =
	| { ok: true }
	| { ok: false; reason: string };

type DeliverEmail = (
	to: string,
	from: string,
	subject: string,
	text: string,
	options?: SendEmailOptions
) => Promise<unknown>;

const inboxAddress = () => process.env.CONTACT_EMAIL?.trim() || PROJECT_INBOX;

const singleLine = (value: string) => value.replace(/[\r\n]+/g, " ").trim();

export const sendContactMessage = async (
	payload: ContactMessage,
	deliver: DeliverEmail = sendEmail
): Promise<ContactDelivery> => {
	const name = payload.name?.trim() ?? "";
	const email = payload.email?.trim() ?? "";
	const message = payload.message?.trim() ?? "";

	if (!name || !email || !message) {
		return { ok: false, reason: "Name, email, and a message are required" };
	}

	if (name.length > 80 || email.length > 254 || message.length > 5000) {
		return { ok: false, reason: "Name, email, or message is too long" };
	}

	if (!EMAIL_PATTERN.test(email)) {
		return { ok: false, reason: "Enter a valid email address" };
	}

	const inbox = inboxAddress();
	const senderName = singleLine(name);

	await deliver(
		inbox,
		inbox,
		`Contact form: ${senderName}`,
		[
			"New message from the portfolio contact form.",
			"",
			`Name: ${senderName}`,
			`Email: ${email}`,
			"",
			message,
		].join("\n"),
		{ replyTo: email }
	);

	await deliver(
		email,
		inbox,
		"I received your message",
		[
			`Hi ${senderName},`,
			"",
			"Thank you for writing. I have your message and will reply to this address.",
			"",
			"Your message:",
			message,
			"",
			"Rakheoana Lefela",
			"https://rakheoana.co.za",
		].join("\n")
	);

	return { ok: true };
};
