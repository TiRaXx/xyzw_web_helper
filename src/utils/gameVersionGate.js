/**
 * 官方游戏壳版本探测。
 *
 * 只做“检测 + 提示 + 清理资源缓存”，不静默替换本地壳文件：
 * 本地壳包含 BIN 登录注入、账号隔离等定制，必须经过冒烟验证才能升级。
 */
export const LOCAL_GAME_BUILD = Object.freeze({
  version: "1.90.3",
  codeVersion: "1.90.3",
  channel: "0.2.0-androidh5",
  syncedAt: "2026-12-09",
});

export const GAME_BUILD_STORAGE_KEY = "zhanhun:game-build-check";
const H5_INDEX_PATH = "/api/link-games/assets/h5/index.html";
const H5_ASSET_PREFIX = "/api/link-games/assets/h5";
const MANIFEST_PATH = `/api/link-games/manifest?platform=hortor&version=${encodeURIComponent(LOCAL_GAME_BUILD.channel)}`;

/** 从官方 h5/index.html 提取脚本指纹。 */
export function parseOfficialH5Index(html) {
  const source = String(html || "");
  const pick = (pattern) => source.match(pattern)?.[1] || "";
  return {
    settings: pick(/settings\.([\da-f]{5,})\.js/i),
    defines: pick(/game-defines\.([\da-f]{5,})\.js/i),
    main: pick(/main\.([\da-f]{5,})\.js/i),
    engine: pick(/cocos2d-js-min\.([\da-f]{5,})\.js/i),
  };
}

/** 从官方 game-defines 文件读取版本号。 */
export function parseOfficialGameDefines(source) {
  const text = String(source || "");
  const pick = (key) =>
    text.match(new RegExp(`${key}\\s*=\\s*["']([^"']+)["']`))?.[1] || "";
  return {
    gameVersion: pick("GAME_VERSION"),
    codeVersion: pick("CODE_VERSION"),
  };
}

/** 生成本地/官方构建的稳定指纹。 */
export function gameBuildFingerprint(build) {
  return [
    build?.version,
    build?.codeVersion,
    build?.channel,
    build?.settings,
    build?.defines,
    build?.main,
    build?.engine,
  ]
    .filter(Boolean)
    .join("|");
}

/** 把 1.90.3-h5 / 1.90.3-h5web / 1.90.3-wx 归一为同一版本号。 */
export function normalizeGameVersion(value) {
  return String(value || "")
    .trim()
    .replace(/[-_](?:h5web|h5|wx|android\w*)$/i, "");
}

/** 对比本地内置壳与官方最新壳。 */
export function compareGameBuild(local, official) {
  const localBuild = local || LOCAL_GAME_BUILD;
  const officialVersion = official?.version || official?.gameVersion || "";
  const officialCode = official?.codeVersion || "";
  if (!officialVersion) {
    return { updateAvailable: false, local: localBuild, official: null };
  }
  const versionChanged =
    normalizeGameVersion(officialVersion) !==
      normalizeGameVersion(localBuild.version) ||
    (officialCode &&
      normalizeGameVersion(officialCode) !==
        normalizeGameVersion(localBuild.codeVersion));
  return {
    updateAvailable: Boolean(versionChanged),
    local: localBuild,
    official: {
      ...official,
      version: officialVersion,
      codeVersion: officialCode || officialVersion,
    },
  };
}

async function readText(fetcher, path, options = {}) {
  const response = await fetcher(path, {
    cache: "no-store",
    credentials: "same-origin",
    ...options,
  });
  if (!response?.ok) throw new Error(`HTTP ${response?.status || 0}`);
  return response.text();
}

/** 拉取官方 h5 壳与 game-defines，失败时返回 null（不阻塞游戏）。 */
export async function fetchOfficialGameBuild(fetcher = fetch) {
  try {
    const html = await readText(fetcher, H5_INDEX_PATH);
    const shell = parseOfficialH5Index(html);
    let defines = {};
    if (shell.defines) {
      const text = await readText(
        fetcher,
        `${H5_ASSET_PREFIX}/game-defines.${shell.defines}.js`,
      );
      defines = parseOfficialGameDefines(text);
    }
    return {
      ...shell,
      ...defines,
      version: defines.gameVersion || "",
      channel: LOCAL_GAME_BUILD.channel,
    };
  } catch {
    return null;
  }
}

/** 通过代理 POST 官方 manifest，作为壳版本探测失败时的补充。 */
export async function fetchOfficialManifest(fetcher = fetch) {
  try {
    const response = await fetcher(MANIFEST_PATH, {
      method: "POST",
      cache: "no-store",
      credentials: "same-origin",
      headers: { "Content-Type": "application/json;charset=UTF-8" },
      body: "",
    });
    if (!response?.ok) return null;
    const payload = await response.json();
    const bundleVers =
      typeof payload?.body?.bundleVers === "string"
        ? JSON.parse(payload.body.bundleVers)
        : payload?.body?.bundleVers;
    return bundleVers
      ? {
          commitId: bundleVers.COMMIT_ID || "",
          game: bundleVers.game || "",
          launcher: bundleVers.launcher || "",
        }
      : null;
  } catch {
    return null;
  }
}

export function readCachedGameBuild(storage = globalThis.localStorage) {
  try {
    const raw = storage?.getItem?.(GAME_BUILD_STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function writeCachedGameBuild(build, storage = globalThis.localStorage) {
  try {
    storage?.setItem?.(
      GAME_BUILD_STORAGE_KEY,
      JSON.stringify({ ...build, checkedAt: Date.now() }),
    );
  } catch {
    /* 隐私模式忽略 */
  }
}
