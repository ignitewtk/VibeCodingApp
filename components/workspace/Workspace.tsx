import { useState } from "react";
import { View } from "react-native";
import { AIAction } from "../../types/AIAction";
import AIChat from "../chat/AIChat";
import MainPanel from "./MainPanel";

export type ViewType =
    | "repo"
    | "branch"
    | "commit"
    | "commitDiff"
    | "preview"
    | "chatHistory";

export default function Workspace() {
    const [activeView, setActiveView] = useState<ViewType>("repo");

    const [repo, setRepo] = useState<string | null>(null);
    const [branch, setBranch] = useState<string | null>(null);
    const [commit, setCommit] = useState<string | null>(null);

    function handleAIAction(action: AIAction) {
        if (action.action === "open_view") {
            setActiveView(action.view);

            if (action.payload?.repo) setRepo(action.payload.repo);
            if (action.payload?.branch) setBranch(action.payload.branch);
            if (action.payload?.commit) setCommit(action.payload.commit);
        }

        if (action.action === "toggle_chat") {
            // 后面可加最小化逻辑
        }
    }
    console.log(activeView)
    console.log(repo)
    console.log(branch)
    console.log(commit)
    return (
        <View style={{ flex: 1 }}>
            <AIChat onAIAction={handleAIAction} />

            <MainPanel
                view={activeView}
                repo={repo}
                branch={branch}
                commit={commit}
                setRepo={(r) => {
                    setRepo(r);
                    setActiveView("branch"); // 选了 repo 后切换到 branch 界面
                }}
                setBranch={(b) => {
                    setBranch(b);
                    setActiveView("commit"); // 选了 branch 后切换到 commit 界面
                }}
                setCommit={(c) => {
                    setCommit(c);
                    setActiveView("commitDiff"); // 选了 commit 后切换到 diff 界面
                }}
            />


        </View>
    );
}
