# Reva Playlist

Standalone Vega-compatible provider. No APK change and no channels, logins, playlists or secrets bundled. This is an independent implementation of the M3U playback idea, not a renamed Hikari binary.

Add `https://github.com/Rakeshsah-dev/reva-providers/tree/reva-playlist` in Reva’s Provider Manager and install **Reva Playlist**. Open that provider’s settings and set **M3U playlist URL** to an extended M3U you own or have permission to use. Then select Reva Playlist on Home. The playlist address is stored in your Reva provider settings, not sent to GitHub. Your client directly requests the playlist and streams; only enter trusted sources, and prefer HTTPS.

Supports grouped browsing, search, relative links and direct HLS (.m3u8), MP4 or DASH (.mpd) playback links. A direct media manifest, browser embeds, login flows, DRM options, external header directives, downloads and EPG are not supported. Extensionless streams are skipped. The provider downloads the playlist, not the media, during browsing. Usable streams depend on your playlist and location.

Build from this directory using `node build.cjs`. Then run `node --test test.cjs`. Run `node smoke.cjs` with FFmpeg installed to test synthetic MP4, HLS and DASH over a loopback HTTP server. The modules are self-contained because Reva loads each entry point separately.
