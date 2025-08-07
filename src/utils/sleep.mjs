let defaultTimeout = 2000; // ms
let currentStep = 0;

export default function sleep(callback, customTimeout) {
  if (!customTimeout) {
    currentStep += 1;

    return new Promise((resolve) =>
      setTimeout(() => {
        callback();
        resolve();
      }, defaultTimeout)
    );
  } else {
    return new Promise((resolve) =>
      setTimeout(() => {
        callback();
        resolve();
      }, customTimeout)
    );
  }
}
