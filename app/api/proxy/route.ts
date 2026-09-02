import axios from "axios";
import {
    cookies,
    headers,
} from "next/headers";
import { buildApiUrl } from "@/services/fetch-utils";
import {
    NextResponse,
} from "next/server";
import {
    revalidatePath,
} from "next/cache";

import { getCookie } from "@/utils/api";
export async function POST(req: Request) {
    const reqUrl = new URL(req.url);

    const backendPath = reqUrl.searchParams.get("url");
    const type = reqUrl.searchParams.get("type") || "json";
    const paths = reqUrl.searchParams.get("paths");

    if (!backendPath) {
        return NextResponse.json(
            {
                message: "API URL is required",
            },
            {
                status: 400,
            }
        );
    }

    try {
        const body =
            type === "formData"
                ? await req.formData()
                : await req.json();

        const token = await getCookie();

        const headersList = await headers();
        const incomingCookie = headersList.get("cookie");

        const backendUrl = buildApiUrl(backendPath);

        const requestHeaders: Record<string, string> = {
            Accept: "application/json",
        };

        if (token) {
            requestHeaders.Authorization = `Bearer ${token}`;
        }

        if (incomingCookie) {
            requestHeaders.Cookie = incomingCookie;
        }
        const response = await axios.post(
            backendUrl,
            body,
            {
                withCredentials: true,
                headers: requestHeaders,
            }
        );

        const setCookieHeader =
            response.headers["set-cookie"];

        if (setCookieHeader) {
            const cookieStore = await cookies();

            setCookieHeader.forEach(
                (cookieString: string) => {
                    const [cookiePair] =
                        cookieString.split(";");

                    const separatorIndex =
                        cookiePair.indexOf("=");

                    if (separatorIndex === -1) {
                        return;
                    }

                    const cookieName =
                        cookiePair.slice(
                            0,
                            separatorIndex
                        );

                    const cookieValue =
                        cookiePair.slice(
                            separatorIndex + 1
                        );

                    cookieStore.set(
                        cookieName,
                        cookieValue,
                        {
                            path: "/",
                            sameSite: "lax",
                        }
                    );
                }
            );
        }

        if (paths) {
            paths
                .split(",")
                .map((path) => path.trim())
                .filter(Boolean)
                .forEach((path) => {
                    revalidatePath(
                        path,
                        "layout"
                    );
                });
        }

        return NextResponse.json(
            response.data,
            {
                status: response.status,
            }
        );
    } catch (error: unknown) {
        if (axios.isAxiosError(error)) {
            console.error(
                "POST proxy error:",
                {
                    url:
                        error.config?.url,
                    status:
                        error.response?.status,
                    data:
                        error.response?.data,
                }
            );

            return NextResponse.json(
                {
                    message: "Request failed",
                    error:
                        error.response?.data ||
                        error.message,
                    status:
                        error.response?.status ||
                        500,
                },
                {
                    status:
                        error.response?.status ||
                        500,
                }
            );
        }

        if (error instanceof Error) {
            return NextResponse.json(
                {
                    message: "Request failed",
                    error: error.message,
                    status: 500,
                },
                {
                    status: 500,
                }
            );
        }

        return NextResponse.json(
            {
                message: "Request failed",
                error: "Unknown error",
                status: 500,
            },
            {
                status: 500,
            }
        );
    }
}