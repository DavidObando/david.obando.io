/**
 * Helper for loading WebAssembly modules inside interactive post stages.
 *
 * Place compiled `.wasm` files in `public/wasm/` (or import them as Vite assets)
 * and call `loadWasm('/wasm/my-module.wasm', imports)` inside a client script.
 */
export async function loadWasm<T extends WebAssembly.Exports = WebAssembly.Exports>(
  url: string | URL,
  imports: WebAssembly.Imports = {},
): Promise<{ instance: WebAssembly.Instance; exports: T }> {
  const response = fetch(url);
  let result: WebAssembly.WebAssemblyInstantiatedSource;

  if (typeof WebAssembly.instantiateStreaming === 'function') {
    try {
      result = await WebAssembly.instantiateStreaming(response, imports);
    } catch {
      const bytes = await (await response).arrayBuffer();
      result = await WebAssembly.instantiate(bytes, imports);
    }
  } else {
    const bytes = await (await response).arrayBuffer();
    result = await WebAssembly.instantiate(bytes, imports);
  }

  return {
    instance: result.instance,
    exports: result.instance.exports as T,
  };
}
