// What the cloud strip on a project tile says.
import "mocha";
import { expect } from "chai";

import { cloudTileStatus, Project } from "../../webapp/src/ctrl-alt-code-custom/cloudTileStatus";

describe("cloudTileStatus", () => {
    const other = { id: "b", name: "Space Dodge" };
    const rows: [string, Partial<Project>, string][] = [
        ["saved since the last change", { modificationTime: 100, ctrlAltCodeCloudSyncTime: 100 }, "saved"],
        ["changed since saving", { modificationTime: 200, ctrlAltCodeCloudSyncTime: 100 }, "notSaved"],
        ["never saved", { modificationTime: 100 }, "notSaved"],
        ["same name as another project", { name: "Space Dodge", modificationTime: 100, ctrlAltCodeCloudSyncTime: 100 }, "duplicate"],
        ["same name and changed", { name: "Space Dodge", modificationTime: 200, ctrlAltCodeCloudSyncTime: 100 }, "duplicate"],
    ];
    for (const [what, fields, expected] of rows) {
        it(what, () => {
            const project = { id: "a", name: "MyProject", ...fields };
            expect(cloudTileStatus(project, [project, other])).to.equal(expected);
        });
    }
});
