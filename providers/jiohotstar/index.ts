import { ProviderDefinition, ProviderNotReadyError } from "../types";

/** Official, user-authorized integration only. No subscription or DRM bypass. */
const notReady = async (): Promise<never> => {
  throw new ProviderNotReadyError(
    "JioHotstar",
    "an official supported integration and playback interface have not been verified"
  );
};
export const jiohotstar: ProviderDefinition = {
  catalog: [],
  genres: [],
  async GetHomePosts() { return []; },
  async GetSearchPosts() { return []; },
  async GetMetaData() { return notReady(); },
  async GetStream() { return notReady(); }
};
