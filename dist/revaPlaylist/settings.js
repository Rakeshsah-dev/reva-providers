// @vega-provider revaPlaylist
// @vega-version 0.1.0
"use strict";
exports.getSettingsSchema = async () => [{type:"text",key:"playlistUrl",label:"M3U playlist URL",description:"Paste a playlist you own or have permission to use. Keep signed or private links on your device.",defaultValue:"",placeholder:"https://example.com/playlist.m3u"}];
