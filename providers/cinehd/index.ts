import { ProviderDefinition, ProviderNotReadyError } from "../types";

/** Implement only lawful public metadata and authorized playback endpoints. */
const notReady = async (): Promise<never> => {
  throw new ProviderNotReadyError(
    "CineHD",
    "source endpoints and permitted playback behavior have not been verified"
  );
};
export const cinehd: ProviderDefinition = {
  catalog: [],
  genres: [],
  async GetHomePosts() { return []; },
  async GetSearchPosts() { return []; },
  async GetMetaData() { return notReady(); },
  async GetStream() { return notReady(); }
};
