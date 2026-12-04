// A project's whiteboards (Microsoft's "project notes") travel inside its
// cloud save, as `projectNotes` next to the code, so Cloud Sync can put
// them back on another laptop.
import { validateProjectNotes } from "../projectNotes";

/** The saved project's JSON with the whiteboards added; unchanged if there are none. */
export function withProjectNotes(projectJson: string, notes?: pxt.workspace.ProjectNotes): string {
    if (!notes) return projectJson;
    return JSON.stringify({ ...JSON.parse(projectJson), projectNotes: notes });
}

/** The whiteboards in a saved project, or undefined if it has none or they aren't valid. */
export function projectNotesFrom(project: { projectNotes?: unknown }): pxt.workspace.ProjectNotes | undefined {
    if (!project.projectNotes) return undefined;
    try {
        return validateProjectNotes(project.projectNotes as pxt.workspace.ProjectNotes);
    } catch (e) {
        console.warn("Ignoring whiteboards that aren't valid:", e);
        return undefined;
    }
}
