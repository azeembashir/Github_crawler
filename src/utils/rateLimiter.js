export async function wait(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export async function handleRateLimit(error) {
  if (error.response && error.response.status === 403) {
    console.log("Rate limit hit. Waiting 60 seconds...");
    await wait(60000);
  } else {
    throw error;
  }
}
