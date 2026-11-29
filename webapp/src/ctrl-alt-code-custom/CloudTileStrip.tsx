import * as React from "react";
import { CloudTileStatus } from "./cloudTileStatus";

// One slim line along the bottom of a project tile (styles in theme/ctrl-alt-code.less).
export function CloudTileStrip(props: { status: CloudTileStatus, onSave: (e: React.MouseEvent) => void }) {
    const { status, onSave } = props;
    if (status === "duplicate") {
        return <div className="cac-cloud-strip duplicate">{lf("Two projects have this name. Rename one to save it.")}</div>;
    }
    if (status === "saved") {
        return <div className="cac-cloud-strip saved"><i className="ui icon cloud" aria-hidden={true} />{lf("Saved to the cloud")}</div>;
    }
    return <div className="cac-cloud-strip not-saved">
        <span>{lf("Not saved to the cloud")}</span>
        <button type="button" onClick={onSave} onKeyDown={e => e.stopPropagation()}>{lf("Save")}</button>
    </div>;
}
