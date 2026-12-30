/**
 * @vitest-environment jsdom
 */
import { describe, it, expect, beforeEach, afterEach, vi } from "vitest"

const ANDROID_UA =
  "Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Mobile Safari/537.36"
const DESKTOP_UA =
  "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36"

beforeEach(() => {
  vi.resetModules()
  delete (window as unknown as { __TAURI_INTERNALS__?: unknown }).__TAURI_INTERNALS__
  delete (window as unknown as { __TAURI__?: unknown }).__TAURI__
})

afterEach(() => {
  delete (window as unknown as { __TAURI_INTERNALS__?: unknown }).__TAURI_INTERNALS__
  delete (window as unknown as { __TAURI__?: unknown }).__TAURI__
})

describe("isAndroidFsActive", () => {
  it("returns false in Android web browsers (no Tauri runtime)", async () => {
    Object.defineProperty(navigator, "userAgent", {
      configurable: true,
      get: () => ANDROID_UA,
    })
    const { isAndroidFsActive } = await import("@/scripts/lib/android-fs.js")
    expect(isAndroidFsActive()).toBe(false)
  })

  it("returns true in Tauri Android WebView", async () => {
    Object.defineProperty(navigator, "userAgent", {
      configurable: true,
      get: () => ANDROID_UA,
    })
    ;(window as unknown as { __TAURI_INTERNALS__?: unknown }).__TAURI_INTERNALS__ = {}
    const { isAndroidFsActive } = await import("@/scripts/lib/android-fs.js")
    expect(isAndroidFsActive()).toBe(true)
  })

  it("returns false in Tauri desktop", async () => {
    Object.defineProperty(navigator, "userAgent", {
      configurable: true,
      get: () => DESKTOP_UA,
    })
    ;(window as unknown as { __TAURI_INTERNALS__?: unknown }).__TAURI_INTERNALS__ = {}
    const { isAndroidFsActive } = await import("@/scripts/lib/android-fs.js")
    expect(isAndroidFsActive()).toBe(false)
  })
})
