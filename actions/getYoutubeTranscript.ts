"use server"

import { api } from '@/convex/_generated/api';
import { FeatureFlag, featureFlagEvents } from '@/features/flags';
import { client } from '@/lib/schemaatic';
import { currentUser } from '@clerk/nextjs/server';
import { ConvexHttpClient } from 'convex/browser';
import { Innertube } from 'youtubei.js';

const convex = new ConvexHttpClient(process.env.NEXT_PUBLIC_CONVEX_URL!)

export interface TranscriptEntry {
    text: string;
    timestamp: string;
}

const youtube = await Innertube.create({
    lang: "en",
    location: "us",
    retrieve_player: false,
})

function formatTimestamp(start_ms: number): string {
    const minutes = Math.floor(start_ms / 60000);
    const seconds = Math.floor((start_ms % 60000) / 1000)
    return `${minutes}: ${seconds.toString().padStart(2, "0")}`;
}

async function fetchTranscript(videoId: string): Promise<TranscriptEntry[]> {
    try {
        const info = await youtube.getInfo(videoId)
        const transcriptData = await info.getTranscript()
        const transcript: TranscriptEntry[] = transcriptData.transcript.content?.body?.initial_segments.map(
            (segment) => ({
                text: segment.snippet.text ?? "N/A",
                timestamp: formatTimestamp(Number(segment.start_ms))
            })
        ) ?? [];

        return transcript
    } catch (error) {
        console.error("Error fetching transcript", error)
        throw error
    }
}

export async function getYoutubeTranscript(videoId: string) {

    const user = await currentUser()

    if (!user?.id) {
        console.log("Error: User not found")
        throw new Error("User not found")
    }



    // TODO: check if transcript already exists in database (is it cached?)
    const existingTranscript = await convex.query(
        api.transcript.getTranscriptByVideoId,
        { videoId, userId: user.id }
    )

    if (existingTranscript) {
        console.log("transcript found in database")
        return {
            cache: "This video has already been transcribed - Accessing cached transcript instead of using od tokens",
            transcript: existingTranscript.transcript,
        }
    }

    try {
        //if not, fetch from Youtube
        const transcript = await fetchTranscript(videoId)

        // store transcript in database
        await convex.mutation(api.transcript.storeTranscript, {
            videoId,
            userId: user.id,
            transcript
        })

        await client.track({
            event: featureFlagEvents[FeatureFlag.TRANSCRIPTION].event,
            company: {
                id: user.id
            },
            user: {
                id: user.id
            }
        })
        console.log("✅ Event tracking complete")
        return {
            transcript,
            cache: "This video was transcribed using a token, the transcript is now saved in the database",
        }
    } catch (error) {
        console.error("❌ Error fetching transcript:", error)
        return {
            transcript: [],
            cache: "Error fetching transcript, please try again later",
        }
    }
}