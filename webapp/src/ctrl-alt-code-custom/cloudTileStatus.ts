// What a project tile's cloud strip says. A duplicate name comes first,
// because the cloud can't save it until one of the two is renamed.
export type CloudTileStatus = "saved" | "notSaved" | "duplicate";

export interface Project {
    id: string;
    name: string;
    modificationTime?: number;
    ctrlAltCodeCloudSyncTime?: number;
}

export function cloudTileStatus(project: Project, all: Project[]): CloudTileStatus {
    if (all.some(p => p && p.id !== project.id && p.name === project.name)) return "duplicate";
    const synced = project.ctrlAltCodeCloudSyncTime;
    return synced && synced >= (project.modificationTime || 0) ? "saved" : "notSaved";
}
