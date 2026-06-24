"use server"

import { api } from "@/convex/_generated/api"
import { getConvexClient } from "@/lib/convex"
import { currentUser } from "@clerk/nextjs/server"

 

export async function getYoutubeVideos() {
    const convex = getConvexClient()
const user = await currentUser()

if(!user) {
    return []
}

const pastVideos = await convex.query(api.videos.getAllVideos, {
    userId: user.id
})

console.log("bug 2: ", pastVideos)

return {
    pastVideos
}

}