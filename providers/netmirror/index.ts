import { ProviderDefinition, ProviderNotReadyError } from "../types";

/**
 * NetMirror adapter scaffold.
 * Implement only documented/public endpoints and playback the source explicitly authorizes.
 * Do not scrape unauthorized streams or defeat access controls.
 */
const notReady = async (): Promise<never> => {
  throw new ProviderNotReadyError(
    "NetMirror",
    "authorized endpoints and current source behavior have not yet been verified"
  );
};

export const netmirror: ProviderDefinition = {
  catalog: [],
  genres: [],
  async GetHomePosts() { return []; },
  async GetSearchPosts() { return []; },
  async GetMetaData() { return notReady(); },
  async GetStream() { return notReady(); }
};
