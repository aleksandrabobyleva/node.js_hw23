function dynamicPromise(time: number): Promise<number> {
  return new Promise((resolve) => setTimeout(() => resolve(time), time));
}

async function handleDynamicPromises(times: number[]): Promise<void> {
  const promises: Promise<number>[] = times.map((time) => dynamicPromise(time));
  const results: number[] = await Promise.all(promises);
  console.log("Dynamic Results:", results);
}

const timeArray: number[] = [1000, 2000, 1500, 500];
handleDynamicPromises(timeArray);
