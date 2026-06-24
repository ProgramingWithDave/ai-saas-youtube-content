import { createAnthropic } from "@ai-sdk/anthropic"
import { NextResponse } from "next/server"
import {streamText, tool} from "ai"
import { currentUser } from "@clerk/nextjs/server"
import { getVideoDetails } from "@/actions/getVideoDetails"
import fetchTranscript from "@/tools/fetchTranscript"
import { generateImage } from "@/tools/generateImage"
import { z } from "zod"
import { getVideoFormUrl } from "@/lib/getVideoFormUrl"
import generateTitle from "@/tools/generateTitle"

const anthropic = createAnthropic({
    apiKey: process.env.CLAUD_API_KEY,
    headers: {
        "anthropic-beta": "token-efficient-tools-2025-02-19"
    },
})

const model = anthropic("claude-3-7-sonnet-20250219")

export async function POST(req: Request) {
    const {messages, videoId} = await req.json()
    const user = await currentUser()

    if(!user) {
        return NextResponse.json({error: "Unauthorized"}, {status: 401})
    }

    const videoDetails = await getVideoDetails(videoId)

    const systemMessage = `You are an AI agent ready to accept questions from the user about ONE specific video. The video ID in question is ${videoId} but you'll refer to this as ${videoDetails?.title || "selected Video"}. Use emojis to make the conversation more engaging. If an errors occurs, explain it to the user and ask them to try again later. If the error suggest the user upgrade, explain that they must upgrade to use the feature, tell them to go to "Manage Plan" in the header and upgrade. If any tool is used, analyse the response amd if it contains a cache, explain that transcript is cached because they previously transcribed the video saving the user a token - use words like dAtabase instead of cache to make it more easy to understand. format for notion.`
  
    const result = streamText({
        model,
        messages: [
            {
                role: "system",
                content: systemMessage,
            },
            ...messages
        ],
        tools: {
            fetchTranscript,
            generateTitle: generateTitle,
            generateImage: generateImage(videoId, user.id),
            getVideoDetails: tool({
                description: "Get the details of a YouTube video",
                parameters: z.object({
                    videoId: z.string().describe("the video ID to get the details")
                }),
                execute: async ({videoId}) => {
                    const videoDetails = await getVideoDetails(videoId)
                    return {videoDetails};
                },
            }),
            extractVideoId: tool({
                description: "Extract the video from a URL",
                parameters: z.object({
                    url: z.string().describe("The URL to extract the video ID from"),
                }),
                execute: async ({url}) => {
                    const videoId = await getVideoFormUrl(url)
                    return {videoId};
                }
            })
        },
    })
  

    return result.toDataStreamResponse()
}