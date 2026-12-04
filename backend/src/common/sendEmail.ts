import { SendEmailCommand, SendEmailCommandInput, SESClient } from "@aws-sdk/client-ses";
import { region } from "@services/awsService";

const ses = new SESClient({ region: region() });

export type SendEmailOptions = {
	replyTo?: string;
};

export const sendEmail = async (
	to: string,
	from: string,
	subject: string,
	text: string,
	options?: SendEmailOptions
) => {
	const replyTo = options?.replyTo?.trim();
	const input: SendEmailCommandInput = {
		Destination: {
			ToAddresses: [to],
		},
		Message: {
			Body: {
				Text: { Data: text, Charset: "UTF-8" },
			},
			Subject: { Data: subject, Charset: "UTF-8" },
		},
		Source: from,
		...(replyTo ? { ReplyToAddresses: [replyTo] } : {}),
	};

	return ses.send(new SendEmailCommand(input));
};
