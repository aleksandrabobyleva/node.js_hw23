function processStringAsync(str: string): Promise<string> {
  return new Promise((resolve) =>
    setTimeout(() => resolve(str.toUpperCase()), Math.random() * 1000)
  );
}

async function processArray(strings: string[]): Promise<void> {
  const promises: Promise<string>[] = strings.map((str) =>
    processStringAsync(str)
  );
  const results: string[] = await Promise.all(promises);
  console.log("Processed results:", results);
}

const stringArray: string[] = ["hello", "world", "async", "processing"];
processArray(stringArray);
