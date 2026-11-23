/** Minimal Vega-compatible provider contracts; verify against the target host version. */
export interface Content { provider: string; [key: string]: unknown; }
export interface Post {
  title: string; link: string; image: string; provider?: string;
  aspectRatio?: number | string; borderRadius?: number; tag?: string; cornerTag?: string;
}
export type TextTrack = {
  title: string; language: string;
  type: "application/x-subrip" | "application/ttml+xml" | "text/vtt";
  uri: string;
};
export interface SkipInterval { title?: string; from: number; to: number; }
export interface Stream {
  server: string; link: string; type: string; quality?: string; tag?: string;
  tags?: string[]; subtitles?: TextTrack[]; headers?: Record<string, string>;
  skip?: SkipInterval[];
}
export interface EpisodeLink {
  title: string; link: string; description?: string; image?: string;
  quickDownload?: boolean; skip?: SkipInterval[];
}
export interface Link {
  title: string; quality?: string; episodesLink?: string; quickDownload?: boolean;
  directLinks?: Array<{
    title: string; link: string; type?: "movie" | "series";
    description?: string; image?: string; quickDownload?: boolean; skip?: SkipInterval[];
  }>;
}
export interface Info {
  title: string; image: string; poster?: string; logo?: string; synopsis: string;
  imdbId: string; tmdbId?: string; type: string; quickDownload?: boolean;
  tags?: string[]; cast?: string[]; rating?: string; linkList: Link[]; webUrl?: string;
}
export interface Catalog { title: string; filter: string; }
export interface ProviderContext {
  axios: {
    get<T = unknown>(url: string, config?: Record<string, unknown>): Promise<{data:T; headers?:Record<string,unknown>}>;
    post<T = unknown>(url: string, body?: unknown, config?: Record<string, unknown>): Promise<{data:T; headers?:Record<string,unknown>}>;
  };
  commonHeaders: Record<string,string>;
  cheerio?: unknown;
  openWebView?: (url:string, options?:Record<string,unknown>) => Promise<{
    data:string; cookies:string; cookieMap:Record<string,string>; userAgent:string; url:string;
  }>;
  kvStore?: {
    get<T = unknown>(key:string):Promise<T|undefined>;
    set(key:string,value:unknown):Promise<void>;
    delete(key:string):Promise<boolean>;
  };
}
export interface ProviderRequest { signal?: AbortSignal; providerContext: ProviderContext; }
export interface SearchRequest extends ProviderRequest { searchQuery:string; page:number; providerValue:string; }
export interface HomeRequest extends ProviderRequest { filter:string; page:number; providerValue:string; }
export interface MetadataRequest extends ProviderRequest { link:string; provider:Content["provider"]; }
export interface StreamRequest extends ProviderRequest { link:string; type:string; isDownload?:boolean; }
export interface ProviderDefinition {
  catalog: Catalog[] | ((params?:{signal?:AbortSignal;providerContext?:ProviderContext})=>Promise<Catalog[]>|Catalog[]);
  genres: Catalog[] | ((params?:{signal?:AbortSignal;providerContext?:ProviderContext})=>Promise<Catalog[]>|Catalog[]);
  GetHomePosts(args:HomeRequest):Promise<Post[]>;
  GetSearchPosts(args:SearchRequest):Promise<Post[]>;
  GetMetaData(args:MetadataRequest):Promise<Info>;
  GetStream(args:StreamRequest):Promise<Stream[]>;
  GetEpisodeLinks?(args:{url:string;providerContext:ProviderContext}):Promise<EpisodeLink[]>;
}
export class ProviderNotReadyError extends Error {
  constructor(provider:string, detail:string) {
    super(`${provider} is not ready: ${detail}`);
    this.name = "ProviderNotReadyError";
  }
}
