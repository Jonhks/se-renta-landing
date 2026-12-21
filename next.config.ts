import {execFileSync} from "node:child_process";
const revision=process.env.VERCEL_GIT_COMMIT_SHA || process.env.BUILD_SHA || execFileSync("git",["rev-parse","HEAD"],{encoding:"utf8"}).trim();
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  env:{BUILD_REVISION:revision.slice(0,7)},
  /* config options here */
};

export default nextConfig;
