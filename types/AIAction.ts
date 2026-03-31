export type OpenViewAction = {
  action: "open_view";
  view:
    | "repo"
    | "branch"
    | "commit"
    | "commitDiff"
    | "preview"
    | "chatHistory";
  payload?: {
    repo?: string;
    branch?: string;
    commit?: string;
    filePath?: string;
  };
};

export type ToggleChatAction = {
  action: "toggle_chat";
};

export type AIAction = OpenViewAction | ToggleChatAction;
