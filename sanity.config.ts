import { defineConfig } from "sanity";
import { deskTool } from "sanity/desk";
import { schema } from "./sanity/schema";
import { projectId, dataset } from "./sanity/env";

export default defineConfig({
  name: "dev-notes",
  title: "Dev Notes Studio",
  basePath: "/studio",

  projectId,
  dataset,

  plugins: [deskTool()],
  schema,
});
