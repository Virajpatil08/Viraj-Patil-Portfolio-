export const BASE_PATH = "/Viraj-Patil-Portfolio-";

export function withBasePath(path: string): string {
  if (!path.startsWith("/")) return path;
  if (path === BASE_PATH || path.startsWith(`${BASE_PATH}/`)) return path;
  return `${BASE_PATH}${path}`;
}
