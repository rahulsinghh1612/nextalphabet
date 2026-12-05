/* eslint-disable @next/next/no-img-element */
// Rahul's character from the reels, full body. Each Build page gets a pose (Oct 20: "show different frames of me
// across the different pages"). Nov 27 2026: switched to character v3 (HD pixel presenter, maroon cardigan, tiny DJI
// mic in his right hand), the same five poses as the reels. No pointing pose: Rahul isn't a fan of it.
export const POSES = ["present", "explain", "chest", "pocket", "rest"] as const;
export type Pose = (typeof POSES)[number];

export function poseFor(n: number): Pose {
  return POSES[((n % POSES.length) + POSES.length) % POSES.length];
}

export function BuildCharacter({ pose, className = "" }: { pose: Pose; className?: string }) {
  return (
    <img
      src={`/build/v3/rahul-${pose}.png`}
      alt=""
      width={402}
      height={756}
      className={`pointer-events-none select-none ${className}`}
    />
  );
}
