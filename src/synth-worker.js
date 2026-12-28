// Prepares sounds away from the drawing thread. build.sh bundles this into synth-worker.txt, which audio.js starts.
import { Job } from './synth.js';
onmessage = e => {
  const j = new Job(e.data);
  j.run(Infinity);
  const d = j.samples();
  postMessage([e.data, d, j.sr], [d.buffer]);
};
postMessage(['ready']);
