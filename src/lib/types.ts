export type CharacterState = {
  id?: string;
  name: string;
  role?: string | null;
  traits: string[];
  motivations?: string | null;
  unknownsGaps: string[];
};

export type PlotThreadState = {
  id?: string;
  description: string;
  status: "open" | "resolved" | "dormant";
};

export type StoryBible = {
  storyId: string;
  premise: string;
  genre?: string | null;
  characters: CharacterState[];
  threads: PlotThreadState[];
};

export type ExtractionResult = {
  // Characters mentioned/updated by this entry. `name` matches an existing
  // character to update it, or introduces a new one if no match exists.
  characters: CharacterState[];
  threads: PlotThreadState[];
  // short human-readable summary of what changed, shown in the story-state view
  changeSummary: string;
};

export type Gap = {
  kind: "character" | "thread" | "world";
  targetName: string;
  description: string;
  priority: number; // higher = more urgent
};

export type TaskType = "full_scene" | "micro_task";

export type GeneratedTask = {
  type: TaskType;
  gapTargeted: string;
  promptText: string;
  targetWordCount: number;
};

export type GeneratedFeedback = {
  clarityNotes: string[];
  craftQuestions: string[];
  forwardPrompt: string;
};

export type CharacterQuestionField = "role" | "trait" | "motivation";

export type CharacterQuestion = {
  id: string;
  prompt: string;
  field: CharacterQuestionField;
  // Present when this question resolves a specific unknownsGaps entry;
  // the exact gap text, so the server can remove that entry on submit.
  gapText?: string;
};

export type CharacterAnswer = {
  field: CharacterQuestionField;
  value: string;
  gapText?: string;
};
