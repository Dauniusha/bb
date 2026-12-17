// @vitest-environment jsdom
import { act, renderHook } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { useGitDiffPanelState } from "./useGitDiffPanelState.js";

function renderPanelState(environmentId: string) {
  return renderHook(() =>
    useGitDiffPanelState({
      environmentId,
      requestedMergeBaseBranch: undefined,
      workspaceStatus: undefined,
      pendingScrollPath: null,
      pendingCommitSha: null,
      pendingSequence: null,
      onClearPendingIntent: () => {},
    }),
  );
}

describe("useGitDiffPanelState file filter", () => {
  it("restores an environment's filename filter after remounting and keeps environments apart", () => {
    const first = renderPanelState("env-a");
    act(() => first.result.current.setGitDiffFileFilter("*.md"));
    first.unmount();

    expect(renderPanelState("env-a").result.current.gitDiffFileFilter).toBe(
      "*.md",
    );
    expect(
      renderPanelState("env-b").result.current.gitDiffFileFilter,
    ).toBeNull();
  });
});
