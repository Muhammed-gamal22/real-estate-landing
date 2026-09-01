import CustomError from "@/lib/customError";

export function buildApiUrl(endpoint: string) {
    const baseUrl = process.env.NEXT_PUBLIC_BASE_URL?.replace(/\/+$/, "");

    if (!baseUrl) {
        throw new Error("NEXT_PUBLIC_BASE_URL is not configured");
    }

    return `${baseUrl}${endpoint.startsWith("/") ? endpoint : `/${endpoint}`}`;
}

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
        // response has no JSON body (204, HTML error, etc.)
    }

    throw new CustomError(message, res.status);
}