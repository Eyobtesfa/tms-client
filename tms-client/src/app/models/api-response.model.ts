import { Temporal } from "@js-temporal/polyfill";
import { TemplateExpression } from "typescript";

export type ApiResponse<T> =
|{status: "loading"}
|{status: "success"; data: T; fetchedAt: Temporal.Instant}
|{status: "error"; message: string; statusCode: number}

export function renderResponse<T>(response: ApiResponse<T>,
    formatter: (data: T) => string,
): string{
    switch(response.status){
        case "loading":
            return "Loading data, please wait...";
        case "success":
            return `Data fetched at ${response.fetchedAt}: ${formatter(response.data)}`;
        case "error":
            return `Error Enrolling ${response.message}`
    }

}