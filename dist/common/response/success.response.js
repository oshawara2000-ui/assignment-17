export function Successresponse({ res, statuscode, msg = "done", result }) {
    return res.status(statuscode).json({ msg, result });
}
/* <t>  its generic haga lesa hatigy f ana msh 3arf eltype bta3ha awl ma a3wzha ha2olo eltype*/ 
