import { handleRequest } from '../scripts/serve.mjs';

export default function site(request, response) {
  return handleRequest(request, response);
}
