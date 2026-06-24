"use client"

import { getVideoDetails } from "@/actions/getVideoDetails"
import { VideoDetails } from "@/types/types"
import Image from "next/image"
import { useEffect, useState } from "react"
import { Skeleton } from "./ui/skeleton"
import Link from "next/link"
import { useQuery } from "convex/react"
import { api } from "@/convex/_generated/api"
import { useUser } from "@clerk/nextjs"
import VideoMenu from "./videoMenu"

interface PastVideoMenu {
    videoId: string;
}

function PastVideoMenu() {
    const { user } = useUser()
    const [videos, setVideos] = useState<VideoDetails[] | []>([])
    const [loading, setLoading] = useState(false)
    // pull videosId from convex
    const videosRaw = user?.id ? useQuery(api.videos.getAllVideos, { userId: user?.id }) : undefined
  
  
  
    useEffect(() => {
      async function getVideosDetails() {
        setLoading(true)
        let videoDetailed: VideoDetails[] = []
        videosRaw?.forEach(async (video) => {
          const videoPulled = await getVideoDetails(video.videoId)
  
          if (!videoPulled) return;
  
          videoDetailed.push(videoPulled)
  
          setVideos(videoDetailed)
          setLoading(false)
        })
      }
  
      getVideosDetails()
    }, [videosRaw])
  
    if (!videosRaw) {
      return null
    }
  
  if(loading) {
    return (
      <div>
        
      </div>
    )
  }
    return (
         <div className="p-5 flex flex-col gap-4 divide-y-2 divide-gray-300 overflow-y-auto">
          {videos.map((video, index) => (
            <VideoMenu video={video} videoId=""   />
          ))}
        </div> 
     
    )
}

export default PastVideoMenu
