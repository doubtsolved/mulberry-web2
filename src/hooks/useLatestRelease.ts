import { useEffect, useState } from 'react';
import { SITE_LINKS } from '../data/siteContent';

export interface ReleaseInfo {
  versionTag: string;
  apkUrl: string;
  sizeMb: string | null;
  status: 'loading' | 'ready' | 'fallback';
}

interface GitHubAsset {
  name?: string;
  browser_download_url?: string;
  size?: number;
}

interface GitHubReleaseResponse {
  tag_name?: string;
  assets?: GitHubAsset[];
}

const INITIAL_RELEASE: ReleaseInfo = {
  versionTag: 'v4.0',
  apkUrl: SITE_LINKS.releasesLatest,
  sizeMb: null,
  status: 'loading',
};

export function useLatestRelease(): ReleaseInfo {
  const [release, setRelease] = useState<ReleaseInfo>(INITIAL_RELEASE);

  useEffect(() => {
    const controller = new AbortController();

    async function fetchLatestRelease() {
      try {
        const response = await fetch(SITE_LINKS.releasesApi, {
          signal: controller.signal,
          headers: { Accept: 'application/vnd.github+json' },
        });
        if (!response.ok) {
          throw new Error(`GitHub API responded with ${response.status}`);
        }
        const data: GitHubReleaseResponse = await response.json();
        const tagName = data.tag_name?.trim() || 'v4.0';
        const apkAsset = (data.assets || []).find(
          (asset) => typeof asset.name === 'string' && asset.name.toLowerCase().endsWith('.apk')
        );

        const apkUrl =
          apkAsset?.browser_download_url && apkAsset.browser_download_url.startsWith('https://')
            ? apkAsset.browser_download_url
            : SITE_LINKS.releasesLatest;

        const sizeMb =
          typeof apkAsset?.size === 'number' && apkAsset.size > 0
            ? (apkAsset.size / (1024 * 1024)).toFixed(1)
            : null;

        setRelease({
          versionTag: tagName,
          apkUrl,
          sizeMb,
          status: 'ready',
        });
      } catch (err) {
        if ((err as DOMException)?.name === 'AbortError') return;
        setRelease({
          versionTag: 'v4.0',
          apkUrl: SITE_LINKS.releasesLatest,
          sizeMb: null,
          status: 'fallback',
        });
      }
    }

    fetchLatestRelease();
    return () => controller.abort();
  }, []);

  return release;
}
