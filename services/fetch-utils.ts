import CustomError from "@/lib/customError";

const BACKEND_URL =
    process.env.API_BASE_URL ||
    "http://192.168.100.14:8001";

export const buildApiUrl = (
    path: string
) => {
    const baseUrl =
        BACKEND_URL.replace(/\/$/, "");

    const cleanPath =
        path.replace(/^\//, "");

    return `${baseUrl}/${cleanPath}`;
};
export async function parseError(res: Response): Promise<never> {
    let message = "Request failed";
    let payload: unknown = null;

    try {
        payload = await res.json();

        if (
            payload &&
            typeof payload === "object" &&
            "message" in payload &&
            typeof (payload as any).message === "string"
        ) {
            message = (payload as any).message;
        }
    } catch {
    }

    throw new CustomError(message, res.status);
}