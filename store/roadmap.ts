import { configureStore, createSlice, PayloadAction } from "@reduxjs/toolkit";
import { RawNodeDatum } from "react-d3-tree";

export interface TreeNode extends RawNodeDatum {}

interface RoadmapState {
  roadmapData: RawNodeDatum | null;
}

const roadmapSlice = createSlice({
  name: "roadmap",
  initialState: { roadmapData: null } as RoadmapState,
  reducers: {
    setRoadmapData: (state, action: PayloadAction<RawNodeDatum>) => {
      state.roadmapData = action.payload;
    },
  },
});

export const { setRoadmapData } = roadmapSlice.actions;
export const selectRoadmapData = (state: { roadmap: RoadmapState }) =>
  state.roadmap.roadmapData;

export const store = configureStore({
  reducer: { roadmap: roadmapSlice.reducer },
});