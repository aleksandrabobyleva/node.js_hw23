function delayResult(value: string, ms: number): Promise<string> {
  return new Promise((resolve) => {
    setTimeout(() => resolve(value), ms);
  });
}

async function sequentialPromises() {
  const result1 = await delayResult("First", 1000);
  console.log(result1);

  const result2 = await delayResult("Second", 500);
  console.log(result2);

  const result3 = await delayResult("Third", 2000);
  console.log(result3);
}

sequentialPromises();
