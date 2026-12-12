import { describe, expect, it, vi } from "vitest";

import DiffView from "src/ui/diff/diffView";
import type { DiffViewState } from "src/types";

function createView() {
    const titleEl = { textContent: "" };
    const view = Object.create(DiffView.prototype) as DiffView;
    Object.assign(view, {
        leaf: { view: { titleEl } },
        refresh: vi.fn().mockResolvedValue(undefined),
    });
    return { view, titleEl };
}

describe("DiffView.setState", () => {
    it("shows the file name in the view title on desktop", async () => {
        const { view, titleEl } = createView();
        const state: DiffViewState = {
            aFile: "note.md",
            aRef: "HEAD",
            bFile: "folder/note.md",
        };

        await view.setState(state, {} as never);

        expect(titleEl.textContent).toBe("Diff: note");
    });
});
