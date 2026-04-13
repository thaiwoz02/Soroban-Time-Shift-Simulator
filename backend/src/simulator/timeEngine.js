/**
 * Time Manipulation Engine
 * Controls the simulated blockchain time offset relative to real time.
 */

let timeOffsetSeconds = 0;
let snapshots = {};

/**
 * Returns the current simulated timestamp (Unix seconds).
 */
function getCurrentSimulatedTime() {
  return Math.floor(Date.now() / 1000) + timeOffsetSeconds;
}

/**
 * Fast-forward simulated time by the given number of seconds.
 */
function fastForward(seconds) {
  timeOffsetSeconds += seconds;
  return getCurrentSimulatedTime();
}

/**
 * Rewind simulated time by the given number of seconds.
 */
function rewind(seconds) {
  timeOffsetSeconds -= seconds;
  return getCurrentSimulatedTime();
}

/**
 * Set simulated time to a specific Unix timestamp.
 */
function setTime(unixTimestamp) {
  const realNow = Math.floor(Date.now() / 1000);
  timeOffsetSeconds = unixTimestamp - realNow;
  return getCurrentSimulatedTime();
}

/**
 * Reset simulated time back to real time.
 */
function resetTime() {
  timeOffsetSeconds = 0;
  return getCurrentSimulatedTime();
}

/**
 * Save a named snapshot of the current time offset.
 */
function saveSnapshot(name) {
  snapshots[name] = {
    offset: timeOffsetSeconds,
    simulatedTime: getCurrentSimulatedTime(),
    savedAt: Date.now(),
  };
  return snapshots[name];
}

/**
 * Restore a previously saved snapshot.
 */
function restoreSnapshot(name) {
  if (!snapshots[name]) throw new Error(`Snapshot "${name}" not found`);
  timeOffsetSeconds = snapshots[name].offset;
  return getCurrentSimulatedTime();
}

/**
 * List all saved snapshots.
 */
function listSnapshots() {
  return snapshots;
}

module.exports = {
  getCurrentSimulatedTime,
  fastForward,
  rewind,
  setTime,
  resetTime,
  saveSnapshot,
  restoreSnapshot,
  listSnapshots,
};
