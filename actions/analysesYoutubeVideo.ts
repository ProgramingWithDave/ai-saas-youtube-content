"use server";

import { getVideoFormUrl } from "@/lib/getVideoFormUrl";
import { redirect } from "next/navigation";



export async function analysesYoutubeVideo(formData: FormData) {
    const url = formData.get("url")?.toString()

    if (!url) return;

    const videoId = getVideoFormUrl(url)

    if (!videoId) return;

    // Redirect to the new post
    redirect(`/video/${videoId}/analysis`)
}