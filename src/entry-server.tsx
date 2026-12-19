import { renderToPipeableStream } from "react-dom/server";
import { PassThrough } from "node:stream";
import App from "./App";
import { metadata, origin, pages } from "./data/metadata";

export { metadata, origin };
export const prerenderRoutes = Object.keys(pages);

export function render(route: string): Promise<string> {
  return new Promise((resolve, reject) => {
    const output = new PassThrough();
    const chunks: Buffer[] = [];
    output.on("data", chunk => chunks.push(Buffer.from(chunk)));
    output.on("end", () => didError
      ? reject(new Error(`SSR reported an error for ${route}`))
      : resolve(Buffer.concat(chunks).toString("utf8")));
    output.on("error", reject);

    let didError = false;
    const stream = renderToPipeableStream(<App staticLocation={route} />, {
      onAllReady() { stream.pipe(output); },
      onShellError(error) { reject(error); },
      onError(error) { didError = true; console.error(error); },
    });
  });
}
