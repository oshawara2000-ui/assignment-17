class customerror extends Error {
    statuscode;
    constructor(message, statuscode, cause) {
        super(message, { cause });
        this.statuscode = statuscode;
        this.name = this.constructor.name; //change error name no custom error name
    }
} //inheritance for Error to add statuscode
export default customerror;
