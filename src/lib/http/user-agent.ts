// Present a current desktop browser identity so feed hosts with bot rules do not
// reject a bare `wachi/<version>` User-Agent. Some WAFs (for example
// Cloudflare rules matching "wachi") block the product token outright.
export const USER_AGENT =
  "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/143.0.0.0 Safari/537.36";
