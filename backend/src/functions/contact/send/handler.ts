import "source-map-support/register";
import ResponseModel, { StatusCode } from "@common/response.model";
import { middyfy } from "@common/lambda";
import { ContactMessage, sendContactMessage } from "@services/sendContactMessage";

const sendContactHandler = async (event: { body?: ContactMessage }) => {
	try {
		const result = await sendContactMessage(event.body ?? {});
		if (result.ok === false) {
			return ResponseModel.badRequest(null, result.reason);
		}

		return ResponseModel.ok({ delivered: true }, "Message sent");
	} catch (error) {
		console.error(error);
		const response =
			error instanceof ResponseModel
				? error
				: new ResponseModel(null, StatusCode.ERROR, "Could not send your message");
		return response.generate();
	}
};

export const main = middyfy(sendContactHandler);
