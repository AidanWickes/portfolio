"use client";
import { ChromaFlow, Shader, Swirl } from "shaders/react";

export default function Background() {
  return (
    <Shader className="w-full aspect-video h-screen">
      <Swirl colorA="#0099FF" colorB="#C44569" />
      <ChromaFlow></ChromaFlow>
    </Shader>
  );
}
