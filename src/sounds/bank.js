// The finished samples. They are made in a background thread, or between frames where the browser has none,
// or at once when one is needed that is not there yet.
import { Job, toBuffer } from '../synth.js';
import workerCode from '../synth-worker.txt';

const AT_ONCE = 6; // sounds the background thread is given at a time
const now = () => performance.now();

const bank = new Map();
const queue = [];
const waiting = new Set();
const away = new Set(); // at the background thread
let job = null; // being made here
let worker = null;

export const has = key => bank.has(key);
export const pending = () => queue.length + away.size + (job ? 1 : 0);
export const idle = () => !queue.length;

function feed() {
  while (worker && away.size < AT_ONCE && queue.length) {
    const key = queue.shift();
    away.add(key);
    worker.postMessage(key);
  }
}
/** Asks for a sound. front: before all others. */
export function want(key, front) {
  if (bank.has(key) || job?.key === key) return;
  if (waiting.has(key)) {
    const i = queue.indexOf(key);
    if (!front || i < 0) return;
    queue.splice(i, 1);
  }
  waiting.add(key);
  if (front) queue.unshift(key);
  else queue.push(key);
  feed();
}
function finish(j) {
  bank.set(j.key, toBuffer(j.samples(), j.sr));
  waiting.delete(j.key);
  if (job === j) job = null;
}
/** The sample, or nothing when it is not ready. must: make it now, whatever it costs. */
export function get(key, must) {
  const ready = bank.get(key);
  if (ready) return ready;
  if (!must) {
    want(key, true);
    return null;
  }
  const j = job?.key === key ? job : new Job(key);
  const i = queue.indexOf(key);
  if (i >= 0) queue.splice(i, 1);
  j.run(Infinity);
  finish(j);
  return bank.get(key);
}
/** Works on the queue for so many milliseconds. */
export function pump(ms) {
  const end = now() + ms;
  while (now() < end) {
    if (!job) {
      if (!queue.length) return;
      job = new Job(queue.shift());
    }
    if (job.run(end)) finish(job);
  }
}

/** Starts the background thread. fallback is called when there can be none. */
export function startWorker(fallback) {
  let done = false;
  const fail = () => {
    if (done) return;
    done = true;
    worker = null;
    for (const key of away) if (!bank.has(key)) queue.unshift(key);
    away.clear();
    fallback();
  };
  try {
    const url = URL.createObjectURL(new Blob([workerCode], { type: 'text/javascript' }));
    const w = new Worker(url);
    const timeout = setTimeout(fail, 4000);
    w.onerror = e => {
      e.preventDefault?.();
      clearTimeout(timeout);
      if (worker) done = false;
      fail();
    };
    w.onmessage = ({ data }) => {
      if (data[0] === 'ready') {
        if (done) return w.terminate();
        done = true;
        clearTimeout(timeout);
        URL.revokeObjectURL(url);
        worker = w;
        return feed();
      }
      const [key, samples, sr] = data;
      away.delete(key);
      waiting.delete(key);
      if (!bank.has(key)) bank.set(key, toBuffer(samples, sr));
      feed();
    };
  } catch {
    fail();
  }
}
