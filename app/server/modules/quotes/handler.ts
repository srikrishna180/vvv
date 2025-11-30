import { getQuotes } from "./db";

export async function fetchQuotes() {
  const quotes = await getQuotes();
  return quotes;
}
