# Reva Internet Archive

A curated, repository-hosted Reva provider. It contains one small catalog of open films and an independent series pilot. It does not download or run any CloudStream plugin, authenticate to any service, or bundle any media.

## Add in Reva 5.7.0

Open Settings → Provider Manager → **+**. Paste the source URL supplied with this test build, choose Add, then install **Reva Internet Archive** from the provider list. Select it from Sources on the Home screen. Use the source URL, not local file import. The other provider sources remain installed.

## Sources and licensing

Playback uses direct MP4 files hosted by Internet Archive. Creator credits, archive items, and license links appear in title details. Pioneer One is for noncommercial use only. Audio is English or dialogue-free; no Hindi audio was verified.

The browse/details/playback pattern was independently reimplemented for Reva after reviewing the Internet Archive CloudStream extension: https://github.com/recloudstream/extensions/tree/master/InternetArchiveProvider. The Kotlin code is not included.
