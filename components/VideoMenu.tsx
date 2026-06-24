import { VideoDetails } from "@/types/types"
import { Link } from "lucide-react"
import Image from "next/image"


interface VideoMenuProps {
    video: VideoDetails;
    videoId: string
}

function VideoMenu({video}: VideoMenuProps) {
  return (
     <Link href={`/video/${videoId}/analysis`} className="w-full p-4 flex gap-2 hover:bg-gray-200 rounded-md transition-all ease-in-out duration-150">
            <Image src={video?.thumbnail} alt="" className="object-contain rounded-sm" width={100} height={100} />

            <div>
                <h1 className="text-sm line-clamp-1">{video.title}</h1>

                <div className="mt-2 flex gap-3">
                    <Image src={video.channel.thumbnail} alt="Channel user image" width={20} height={20} className="object-contain rounded-full" />

                    <h1>{video.channel.title}</h1>
                </div>
            </div>
        </Link>
  )
}

export default VideoMenu
