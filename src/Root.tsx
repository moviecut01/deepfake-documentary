import React from "react";
import { Composition, Sequence, Audio, staticFile } from "remotion";

const clips = Array.from({ length: 15 }, (_, i) => `audio/clip${i + 1}.mp3`);
const clipDurationInFrames = 300;

const Documentary: React.FC = () => {
  return (
    <div
      style={{
        flex: 1,
        backgroundColor: "#0b0f17",
        color: "#ffffff",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontSize: 48,
        fontFamily: "sans-serif",
      }}
    >
      {clips.map((src, index) => (
        <Sequence
          key={src}
          from={index * clipDurationInFrames}
          durationInFrames={clipDurationInFrames}
        >
          <Audio src={staticFile(src)} />
          <div>Clip {index + 1}</div>
        </Sequence>
      ))}
    </div>
  );
};

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="Documentary"
      component={Documentary}
      durationInFrames={clips.length * clipDurationInFrames}
      fps={30}
      width={1920}
      height={1080}
    />
  );
};
