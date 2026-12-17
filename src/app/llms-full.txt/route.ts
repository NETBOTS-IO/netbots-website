import { GET as getLlmsTxt } from "@/app/llms.txt/route";

export const revalidate = 3600;

export async function GET() {
  return getLlmsTxt();
}
