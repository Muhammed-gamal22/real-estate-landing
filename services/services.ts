import axios from "axios";

export const postData = async (
    url: string,
    data: any,
    type?: "json" | "formData"
) => {
    const response = await axios.post(
        `/api/register?url=${encodeURIComponent(url)}&type=${type || "json"}`,
        data
    );

    return response.data;
};