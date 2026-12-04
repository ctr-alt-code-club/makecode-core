// A project's whiteboards travel inside its cloud save, and come back on Cloud Sync.
import "mocha";
import { expect } from "chai";

import { projectNotesFrom, withProjectNotes } from "../../webapp/src/ctrl-alt-code-custom/cloudProjectNotes";

const board = { id: "whiteboard-1", name: "Level plan", text: "boss at the end" };
const notes = { whiteboards: [board], activeWhiteboardId: "whiteboard-1" };
const saved = JSON.stringify({ meta: { name: "Maze" }, source: "{}" });

describe("withProjectNotes", () => {
    it("leaves a project without whiteboards as it was", () => {
        expect(withProjectNotes(saved, undefined)).to.equal(saved);
    });

    it("adds the whiteboards next to the code, and they come back", () => {
        const project = JSON.parse(withProjectNotes(saved, notes));
        expect(project.source).to.equal("{}");
        const back = projectNotesFrom(project);
        expect(back.activeWhiteboardId).to.equal("whiteboard-1");
        expect(back.whiteboards.map(b => b.text)).to.deep.equal(["boss at the end"]);
    });
});

describe("projectNotesFrom", () => {
    const rows: [string, unknown][] = [
        ["no whiteboards", undefined],
        ["not a list of whiteboards", { whiteboards: "nope", activeWhiteboardId: "x" }],
        ["the active whiteboard is missing", { whiteboards: [board], activeWhiteboardId: "other" }],
    ];
    for (const [what, projectNotes] of rows) {
        it(`ignores ${what}`, () => {
            expect(projectNotesFrom({ projectNotes })).to.equal(undefined);
        });
    }
});
