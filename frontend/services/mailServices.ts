import axios from "axios";
import { http } from "./httpService";

export type ContactMessage = {
  name: string;
  email: string;
  message: string;
};

export const sendEmail = async (message: ContactMessage) => {
  try {
    const { data } = await http.post("/api/contact", message);
    return data;
  } catch (error) {
    if (axios.isAxiosError(error) && error.response?.status === 400) {
      const apiMessage = error.response.data?.message;
      if (typeof apiMessage === "string" && apiMessage) {
        throw new Error(apiMessage);
      }
    }

    throw new Error("The message could not be sent. Try again in a moment.");
  }
};
