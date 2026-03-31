import BranchView from "./views/BranchView";
import CommitDiffView from "./views/CommitDiffView";
import CommitView from "./views/CommitView";
import RepoView from "./views/RepoView";
import { ViewType } from "./Workspace";

export default function MainPanel({
  view,
  repo,
  branch,
  commit,
  setRepo,
  setBranch,
  setCommit,
}: {
  view: ViewType;
  repo: string | null;
  branch: string | null;
  commit: string | null;
  setRepo?: (repo: any) => void;
  setBranch?: (branch: string) => void;
  setCommit?: (commit: any) => void;
}) {
  if (view === "repo") {
    return <RepoView onSelect={setRepo} />;
  }

  if (view === "branch" && repo) {
    return <BranchView repo={repo} onSelect={setBranch} />;
  }

  if (view === "commit" && branch) {
    return <CommitView branch={branch} onSelect={setCommit} />;
  }

  if (view === "commitDiff" && commit) {
    return <CommitDiffView commit={commit} />;
  }

  return null;
}
