import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import {
  compareGameBuild,
  gameBuildFingerprint,
  LOCAL_GAME_BUILD,
  parseOfficialGameDefines,
  parseOfficialH5Index,
} from "../src/utils/gameVersionGate.js";

test("从官方 h5 index 提取脚本指纹", () => {
  const html = `
    <script src="src/settings.a1489.js"></script>
    <script src="game-defines.ab7b1.js"></script>
    <script src="main.b357f.js"></script>
    <script src="cocos2d-js-min.a5841.js"></script>`;
  assert.deepEqual(parseOfficialH5Index(html), {
    settings: "a1489",
    defines: "ab7b1",
    main: "b357f",
    engine: "a5841",
  });
});

test("从官方 game-defines 提取版本", () => {
  const text = `
    gt.GAME_VERSION = "1.90.3-h5";
    gt.CODE_VERSION = "1.90.3";`;
  assert.deepEqual(parseOfficialGameDefines(text), {
    gameVersion: "1.90.3-h5",
    codeVersion: "1.90.3",
  });
});

test("官方版本变化时提示更新", () => {
  const result = compareGameBuild(LOCAL_GAME_BUILD, {
    version: "1.90.4-h5",
    codeVersion: "1.90.4",
  });
  assert.equal(result.updateAvailable, true);
  assert.equal(result.official.version, "1.90.4-h5");
});

test("官方版本一致时不提示更新", () => {
  const result = compareGameBuild(LOCAL_GAME_BUILD, {
    version: LOCAL_GAME_BUILD.version,
    codeVersion: LOCAL_GAME_BUILD.codeVersion,
  });
  assert.equal(result.updateAvailable, false);
});

test("无法获取官方版本时不误报更新", () => {
  assert.equal(compareGameBuild(LOCAL_GAME_BUILD, null).updateAvailable, false);
  assert.equal(
    compareGameBuild(LOCAL_GAME_BUILD, { version: "" }).updateAvailable,
    false,
  );
});

test("构建指纹包含壳与脚本指纹", () => {
  const fingerprint = gameBuildFingerprint({
    version: "1.90.3",
    codeVersion: "1.90.3",
    channel: "0.2.0-androidh5",
    settings: "a1489",
    defines: "ab7b1",
  });
  assert.match(fingerprint, /1\.90\.3/);
  assert.match(fingerprint, /a1489/);
  assert.match(fingerprint, /0\.2\.0-androidh5/);
});

test("两套游戏壳的版本与通道保持一致", () => {
  const runtime = readFileSync(
    new URL("../public/game-runtime/game-defines.js", import.meta.url),
    "utf8",
  );
  const legacy = readFileSync(
    new URL("../public/game/game-defines.a175e.js", import.meta.url),
    "utf8",
  );
  const legacyMain = readFileSync(
    new URL("../public/game/main.2a00e.js", import.meta.url),
    "utf8",
  );
  for (const source of [runtime, legacy]) {
    assert.match(source, /1\.90\.3/);
    assert.match(source, /0\.2\.0-androidh5/);
  }
  assert.match(legacyMain, /MANIFEST_CLIENT_VERSION/);
  assert.match(legacyMain, /0\.2\.0-androidh5/);
});

test("渠道后缀不同但基础版本一致时不误报", () => {
  const result = compareGameBuild(LOCAL_GAME_BUILD, {
    version: "1.90.3-h5",
    codeVersion: "1.90.3",
  });
  assert.equal(result.updateAvailable, false);
});
