import usermodel from "../models/user.model.js";
import dbrepo from "./db.repo.js";
class userrepo extends dbrepo {
    constructor() {
        super(usermodel);
    }
    async checkuser(id) {
        return await this.findone({ filter: { _id: id } }) != null;
    }
}
export default new userrepo();
/* mn el2akhr eluser repo hia5od mn eldb repo elmethods w yst5dmha */ 
