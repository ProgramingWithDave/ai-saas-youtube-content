"use client"
import { getYoutubeVideos } from "@/actions/getYoutubeVideos"
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { api } from "@/convex/_generated/api"
import { useUser } from "@clerk/nextjs"
import { Button } from "@schematichq/schematic-components"
import { useQuery } from "convex/react"
import { AlignJustify } from "lucide-react"
import { useEffect, useState } from "react"
import PastVideoMenu from "./PastVideoMenu"
import { Id } from "@/convex/_generated/dataModel"
import { VideoDetails } from "@/types/types"
import { getVideoDetails } from "@/actions/getVideoDetails"

interface VideosProps {
  _id: Id<"videos">;
  _creationTime: number;
  videoId: string;
  userId: string

}

function VideoHistoryMenu() {

  return (
    <Sheet>
      <SheetTrigger asChild>
        <AlignJustify className="cursor-pointer" />
      </SheetTrigger>
      <SheetContent>
        <SheetHeader>
          <SheetTitle>Past videos</SheetTitle>
          <SheetDescription>
            youtube videos already analyzed (might not require tokens)
          </SheetDescription>
        </SheetHeader>
        <PastVideoMenu />
      </SheetContent>
    </Sheet>
  )
}

export default VideoHistoryMenu
