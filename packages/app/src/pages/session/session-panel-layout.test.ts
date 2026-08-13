import { describe, expect, test } from "bun:test"
import { sessionPanelLayout } from "./session-panel-layout"

describe("sessionPanelLayout", () => {
  test("visible when review or files open", () => {
    expect(sessionPanelLayout({ review: false, files: false })).toEqual({
      visible: false,
    })
    expect(sessionPanelLayout({ review: false, files: true })).toEqual({
      visible: true,
    })
    expect(sessionPanelLayout({ review: true, files: false })).toEqual({
      visible: true,
    })
    expect(sessionPanelLayout({ review: true, files: true })).toEqual({
      visible: true,
    })
  })
})
