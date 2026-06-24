"use client"

import { useUser } from "@clerk/nextjs"
import Usage from "./Usage"
import { FeatureFlag } from "@/features/flags"
import { useQuery } from "convex/react"
import { api } from "@/convex/_generated/api"
import Image from "next/image"

function ThumbnailGeneration({ videoId }: { videoId: string }) {
  const { user } = useUser()

  const images = useQuery(api.images.getImages, {
    videoId,
    userId: user?.id ?? ""
  })

  return (
    <div className="rounded-xl flex flex-col p-4 border">
      <div className="min-w-52">
        <Usage featureFlag={FeatureFlag.IMAGE_GENERATION} title="Thumbnail Generation" />
      </div>

      <div className="flex  gap-4 mt-5">
        {images?.map((image) => {
          if (!image.url) return;
          return (
            <Image key={image.url} alt="generated image" src={image.url} height={200} className="object-contain rounded-md" width={200} />
          )
        })}
      </div>
    </div>
  )
}

export default ThumbnailGeneration
