function fetchData() {
  // Simulate an async data fetch
  return new Promise<string>((resolve) => {
    setTimeout(() => {
      resolve("Fetched Data");
    }, 1000);
  });
}

export async function AsyncComponent() {
  const data = await fetchData();
  return <div>Data: {data}</div>;
}
