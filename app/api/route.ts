
// app/api/register/route.ts

import { buildApiUrl } from "@/services/fetch-utils";
import { getCookie } from "@/utils/api";
import axios from "axios";
import { revalidatePath } from "next/cache";
import { cookies, headers } from "next/headers";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
    const reqUrl = new URL(req.url);

    const apiUrl = reqUrl.searchParams.get("url");
    const type = reqUrl.searchParams.get("type");
    const paths = reqUrl.searchParams.get("paths");

    if (!apiUrl) {
        return NextResponse.json(
            { message: "API URL is required" },
            { status: 400 }
        );
    }

    try {
        // --------------------------------------------------
        // Get request body
        // --------------------------------------------------
        const body =
            type === "formData"
                ? await req.formData()
                : await req.json();

        // --------------------------------------------------
        // Get authentication data
        // --------------------------------------------------
        const token = await getCookie();
        const headersList = await headers();

        const incomingCookie = headersList.get("cookie");

        // --------------------------------------------------
        // Build backend URL
        // --------------------------------------------------
        const url = buildApiUrl(apiUrl);

        // --------------------------------------------------
        // Send request to Backend
        // --------------------------------------------------
        const response = await axios.post(url, body, {
            withCredentials: true,

            headers: {
                ...(token
                    ? {
                        Authorization: `Bearer ${token}`,
                    }
                    : {}),

                ...(incomingCookie
                    ? {
                        Cookie: incomingCookie,
                    }
                    : {}),
            },
        });

        // --------------------------------------------------
        // Handle Backend Set-Cookie
        // --------------------------------------------------
        const setCookieHeader = response.headers["set-cookie"];

        if (setCookieHeader) {
            const cookieStore = await cookies();

            setCookieHeader.forEach((cookieString: string) => {
                const [cookiePair] = cookieString.split(";");

                const separatorIndex = cookiePair.indexOf("=");

                if (separatorIndex === -1) return;

                const cookieName = cookiePair.slice(0, separatorIndex);
                const cookieValue = cookiePair.slice(separatorIndex + 1);

                cookieStore.set(cookieName, cookieValue, {
                    path: "/",
                    sameSite: "lax",
                });
            });
        }

        // --------------------------------------------------
        // Revalidate paths
        // --------------------------------------------------
        if (paths) {
            const pathsArray = paths
                .split(",")
                .map((path) => path.trim())
                .filter(Boolean);

            pathsArray.forEach((path) => {
                revalidatePath(path, "layout");
            });
        }

        // --------------------------------------------------
        // Return Backend response
        // --------------------------------------------------
        return NextResponse.json(response.data, {
            status: response.status,
        });
    } catch (error: unknown) {
        if (axios.isAxiosError(error)) {
            return NextResponse.json(
                {
                    message: "Request failed",
                    error: error.response?.data || error.message,
                    status: error.response?.status || 500,
                },
                {
                    status: error.response?.status || 500,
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

// ======================================================
// DELETE
// ======================================================

export async function DELETE(req: Request) {
    const reqUrl = new URL(req.url);

    const apiUrl = reqUrl.searchParams.get("url");

    if (!apiUrl) {
        return NextResponse.json(
            { message: "API URL is required" },
            { status: 400 }
        );
    }

    try {
        // --------------------------------------------------
        // Get authentication data
        // --------------------------------------------------
        const token = await getCookie();
        const headersList = await headers();

        const incomingCookie = headersList.get("cookie");

        // --------------------------------------------------
        // Build Backend URL
        // --------------------------------------------------
        const url = buildApiUrl(apiUrl);

        // --------------------------------------------------
        // Send DELETE request
        // --------------------------------------------------
        const response = await axios.delete(url, {
            withCredentials: true,

            headers: {
                ...(token
                    ? {
                        Authorization: `Bearer ${token}`,
                    }
                    : {}),

                ...(incomingCookie
                    ? {
                        Cookie: incomingCookie,
                    }
                    : {}),
            },
        });

        // --------------------------------------------------
        // Handle Backend Set-Cookie
        // --------------------------------------------------
        const setCookieHeader = response.headers["set-cookie"];

        if (setCookieHeader) {
            const cookieStore = await cookies();

            setCookieHeader.forEach((cookieString: string) => {
                const [cookiePair] = cookieString.split(";");

                const separatorIndex = cookiePair.indexOf("=");

                if (separatorIndex === -1) return;

                const cookieName = cookiePair.slice(0, separatorIndex);
                const cookieValue = cookiePair.slice(separatorIndex + 1);

                cookieStore.set(cookieName, cookieValue, {
                    path: "/",
                    sameSite: "lax",
                });
            });
        }

        // --------------------------------------------------
        // Return Backend response
        // --------------------------------------------------
        return NextResponse.json(response.data, {
            status: response.status,
        });
    } catch (error: unknown) {
        if (axios.isAxiosError(error)) {
            return NextResponse.json(
                {
                    message: "Request failed",
                    error: error.response?.data || error.message,
                    status: error.response?.status || 500,
                },
                {
                    status: error.response?.status || 500,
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

