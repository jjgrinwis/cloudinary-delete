import { ZuploContext, ZuploRequest, environment } from "@zuplo/runtime";

export default async function (request: ZuploRequest, context: ZuploContext) {
  // Cloudinary endpoint useing based auth. Read API key and secret via .env
  const username = environment.CLOUDINARY_API_KEY;
  const password = environment.CLOUDINARY_API_SECRET;
  
  if (!username || !password) {
    context.log.error("Basic auth credentials not configured");
    return request;
  }
  
  // Calculate Basic Auth header
  const credentials = `${username}:${password}`;
  const encoded = btoa(credentials);
  const authHeader = `Basic ${encoded}`;
  
  // Add to outgoing request
  request.headers.set("Authorization", authHeader);
  
  return request;
}