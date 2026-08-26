export async function fetchJSON(url) {
    const response = await fetch(
        url
    );
    const data = await response.json()
    return data;
}

export class HttpError extends Error{
    constructor(statusCode,message) {
        super(message)

        this.name = this.constructor.name
        this.statusCode = statusCode
    }
}