
class customerror extends Error{
    constructor(message: string,public statuscode:number, cause?: unknown){
        super(message, {cause})
        this.name=this.constructor.name//change error name no custom error name
    }
}//inheritance for Error to add statuscode

export default customerror