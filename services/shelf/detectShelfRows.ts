import { apiBaseUrl } from "@/configs/environment";

export const detectShelfRows = async (imageUri: string, fileName: string) => {
  try {
    const formData = new FormData() as any;

    formData.append("file", {
      uri: imageUri,
      name: fileName,
      type: "image/png",
    });

    const response = await fetch(`${apiBaseUrl}/predict`, {
      method: "POST",
      body: formData,
    });

    const data = await response.json();

    return data;
  } catch (error) {
    throw error
  }
};