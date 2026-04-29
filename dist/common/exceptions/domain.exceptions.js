import customerror from "./custom.err.js";
export class BadrequestException extends customerror {
    constructor(message = "bad request", cause) {
        super(message, 400, cause);
    }
}
export class UnauthorizEdexception extends customerror {
    constructor(message = "unauthorized", cause) {
        super(message, 400, cause);
    }
}
export class ConflictException extends customerror {
    constructor(message = "conflict error", cause) {
        super(message, 400, cause);
    }
}
export class NotfoundException extends customerror {
    constructor(message = "not found", cause) {
        super(message, 400, cause);
    }
}
