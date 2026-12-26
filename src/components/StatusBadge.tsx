import type { TaskStatus } from "../types/task";

interface StatusBadgeProperties {
    status : TaskStatus ;
}

function StatusBadge ({status } : StatusBadgeProperties) {
    const className = status
    .toLowerCase()
    .replace("", "-");

    return (
        <span className = {`status-badge status-${className}`}>
            {status}
        </span>
    );
}
export default StatusBadge;