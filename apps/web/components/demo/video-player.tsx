"use client";

import React from "react";
import { Clapperboard } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { getYouTubeEmbedUrl, getYouTubePlaylistEmbedUrl } from "@/lib/video";

/**
 * Demo video player.
 * - YouTube URLs (watch, youtu.be, shorts, live, embed) -> embedded player.
 * - YouTube playlist URLs (playlist?list=, watch?list=) -> playlist player.
 * - Any other http(s) URL -> native <video> element.
 * - Empty URL -> professional "Video Coming Soon" placeholder.
 * To add a video later, just paste the URL into the lesson's `videoUrl` in
 * lib/demo/demoCourses.ts — no code changes needed.
 */
export function DemoVideoPlayer({
  videoUrl,
  title,
}: {
  videoUrl?: string | null;
  title?: string;
}) {
  const trimmed = (videoUrl || "").trim();

  if (!trimmed) {
    return (
      <Card className="overflow-hidden">
        <CardContent className="flex aspect-video flex-col items-center justify-center gap-3 bg-gradient-to-br from-brand-navy via-slate-900 to-blue-950 p-8 text-center">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-white/10">
            <Clapperboard className="h-8 w-8 text-brand-cyan" />
          </div>
          <p className="text-lg font-semibold text-white">Video Coming Soon</p>
          <p className="max-w-sm text-sm text-slate-300">
            {title
              ? `The recording for "${title}" is being prepared. Check back shortly.`
              : "This lesson video is being prepared. Check back shortly."}
          </p>
        </CardContent>
      </Card>
    );
  }

  const playlistEmbed = getYouTubePlaylistEmbedUrl(trimmed);
  const youtubeEmbed = playlistEmbed || getYouTubeEmbedUrl(trimmed);
  if (youtubeEmbed) {
    return (
      <Card className="overflow-hidden">
        <div className="aspect-video w-full bg-black">
          <iframe
            src={youtubeEmbed}
            title={title || "Lesson video"}
            className="h-full w-full"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>
      </Card>
    );
  }

  return (
    <Card className="overflow-hidden">
      <video controls className="aspect-video w-full bg-black" src={trimmed}>
        Your browser does not support the video tag.
      </video>
    </Card>
  );
}
