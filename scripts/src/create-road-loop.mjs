import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const media = fileURLToPath(new URL('../../artifacts/seth-clark-music/public/media/', import.meta.url));

// The original starts distorting near five seconds. Only use the first four.
// Wrap the last 0.75 seconds into the beginning, preserving forward motion.
execFileSync('ffmpeg', [
  '-y', '-hide_banner', '-loglevel', 'error',
  '-i', `${media}sound-bridge-pingpong.mp4`,
  '-filter_complex',
  '[0:v]trim=start=0:end=4,setpts=PTS-STARTPTS,split=2[main][head];' +
  '[head]trim=end=0.75,setpts=PTS-STARTPTS[intro];' +
  '[main][intro]xfade=transition=fade:duration=0.75:offset=3.25,' +
  'trim=start=0.75:end=4,setpts=PTS-STARTPTS,format=yuv420p[out]',
  '-map', '[out]', '-an', '-c:v', 'libx264',
  '-preset', 'medium', '-crf', '25', '-movflags', '+faststart',
  `${media}sound-bridge-road-loop.mp4`,
], { stdio: 'inherit' });
