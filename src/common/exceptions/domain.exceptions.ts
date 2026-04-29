import customerror from "./custom.err.js";


export class BadrequestException extends customerror{
    constructor(message:string="bad request",cause?:unknown){
        super(message,400,cause)
    }
}
export class UnauthorizEdexception extends customerror{
    constructor(message:string="unauthorized",cause?:unknown){
        super(message,400,cause)
    }
}
export class ConflictException extends customerror{
    constructor(message:string="conflict error",cause?:unknown){
        super(message,400,cause)
    }
}
export class NotfoundException extends customerror{
    constructor(message:string="not found",cause?:unknown){
        super(message,400,cause)
    }
}