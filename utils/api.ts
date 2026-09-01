"use server";

import { revalidateTag } from "next/cache";
import { cookies } from "next/headers";
import { isProd } from "./isProd";
// import "nprogress/nprogress.css";


// export const serverInstance = axios.create({
//   baseURL: process.env.NEXT_PUBLIC_BASE_URL,
// });


export const saveCookie = async (token: string) => {
    const cookieStore = await cookies();
    cookieStore.set("auth_token", token, {
        path: "/",
        sameSite: "lax",
        secure: isProd,
    });
};

export const getCookie = async (name: string = "auth_token") => {
    const cookieStore = await cookies();
    return cookieStore.get(name)?.value || null;
};

export const getDeviceCode = async () => {
    const cookieStore = await cookies();
    return cookieStore.get("device_code")?.value || null;
};

export const deleteCookie = async (name: string[] | string = "auth_token") => {
    "use server";

    const cookieStore = await cookies();

    if (typeof name === "string") {
        cookieStore.delete(name);
    } else {
        name.forEach((name) => {
            cookieStore.delete(name);
        });
    }
};

export async function revalidateTagAction(tag: string) {
    revalidateTag(tag, "max");
}