"use client";

import { useState, useRef } from "react";
import { Play } from "lucide-react";

interface VideoPlayerProps {
  src?: string;
  poster?: string;
  title?: string;
}

export default function VideoPlayer({
  src = "/images/aboutpage/about_video.mp4",
  poster = "/images/aboutpage/about_video.png",
  title = "SkillKwiz Video Overview",
}: VideoPlayerProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  const handlePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
        setIsPlaying(false);
      } else {
        videoRef.current.play();
        setIsPlaying(true);
      }
    }
  };

  return (
    <section className="w-full bg-white py-12">
      <div className="max-w-6xl mx-auto px-6">
        <div className="relative rounded-2xl overflow-hidden shadow-2xl bg-black border border-slate-200 group">
          <video
            ref={videoRef}
            src={src}
            poster={poster}
            controls={isPlaying}
            onPlay={() => setIsPlaying(true)}
            onPause={() => setIsPlaying(false)}
            className="w-full h-[320px] md:h-[480px] object-cover"
          >
            Your browser does not support the video tag.
          </video>

          {/* Custom Play Button Overlay */}
          {!isPlaying && (
            <div
              onClick={handlePlay}
              className="absolute inset-0 bg-black/30 backdrop-blur-[2px] flex items-center justify-center cursor-pointer transition-all duration-300 group-hover:bg-black/20"
            >
              <div className="w-20 h-20 md:w-24 md:h-24 bg-[#00418d] hover:bg-[#003370] rounded-full flex items-center justify-center shadow-2xl transform hover:scale-110 transition-all duration-300 border-4 border-white/80">
                <Play className="w-10 h-10 md:w-12 md:h-12 text-white ml-1.5 fill-white" />
              </div>
            </div>
          )}
        </div>
        <p className="text-center text-xs text-slate-500 mt-3 font-medium">
          Click the play button to watch the SkillKwiz assessment overview.
        </p>
      </div>
    </section>
  );
}
