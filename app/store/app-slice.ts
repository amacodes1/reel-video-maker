import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import { projects as seedProjects, type Project } from "@/lib/mock-data";
import type { RootState } from "@/store";

type AppState = {
  sidebarCollapsed: boolean;
  projects: Project[];
  credits: number;
};

const initialState: AppState = {
  sidebarCollapsed: false,
  projects: seedProjects,
  credits: 1240,
};

const appSlice = createSlice({
  name: "app",
  initialState,
  reducers: {
    toggleSidebar(state) {
      state.sidebarCollapsed = !state.sidebarCollapsed;
    },
    addProject(state, action: PayloadAction<Project>) {
      state.projects.unshift(action.payload);
    },
    consumeCredits(state, action: PayloadAction<number>) {
      state.credits = Math.max(0, state.credits - action.payload);
    },
  },
});

export const { toggleSidebar, addProject, consumeCredits } = appSlice.actions;

const selectAppState = (state: RootState) => state.app;

export const selectSidebarCollapsed = (state: RootState) =>
  selectAppState(state).sidebarCollapsed;
export const selectProjects = (state: RootState) =>
  selectAppState(state).projects;
export const selectCredits = (state: RootState) =>
  selectAppState(state).credits;

export default appSlice.reducer;
