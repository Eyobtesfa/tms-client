import { Temporal } from "@js-temporal/polyfill";

export interface Student {
    readonly id: string;
    name: string;
    enrollmentDate: Temporal.Instant;
    gpa?: number;
}

export function isStudent(value: unknown): value is Student {
    if (typeof value !== "object" || value === null) {
        return false;
    }
    const record = value as Record<string, unknown>;
    return (
        "id" in record &&
        "name" in record &&
        typeof record["id"] === "string" &&
        typeof record["name"] === "string"
    );
}

export function parseStudent(raw: unknown): Student {
    if (typeof raw !== "object" || raw === null) {
        throw new TypeError(
            `Expected an object to parse as Student, but received ${raw === null ? "null" : typeof raw}`
        );
    }
    const obj = raw as Record<string, unknown>;

    if (typeof obj["id"] !== "string") {
        throw new TypeError(
            `Expected 'id' to be a string, but received ${typeof obj["id"]}`
        );
    }

    if (typeof obj["name"] !== "string") {
        throw new TypeError(
            `Expected 'name' to be a string, but received ${typeof obj["name"]}`
        );
    }

    return {
        id: obj["id"],
        name: obj["name"],
        enrollmentDate: Temporal.Now.instant(),
    };
}