import express, { type NextFunction } from "express"
import authrouter from "./moduls/auth/auth.controller.js"
import cors from 'cors'
import path from "path"

import { globalerrorhandlingmiddleware } from "./middlewares/globalerror.middleware.js"
import { serverport } from "./config/config.service.js"
import { testdbconnection } from "./DB/connection.js"
import { testredisconnection } from "./DB/redis/redis.connection.js"
import userrouter from "./moduls/user/user.controller.js"
async function bootstrap() {
    const port = serverport
    const app: express.Express = express()
    app.use(express.json())
    app.use(cors())
    app.use("/auth", authrouter)
    app.use("/user", userrouter)

    await testdbconnection()
    await testredisconnection()
    app.use("/", (req: express.Request, res: express.Response, next: express.NextFunction): express.Response => {
        return res.status(404).send("landing")
    })//dummy api

    app.use("/dummy", (req: express.Request, res: express.Response, next: express.NextFunction): express.Response => {
        return res.status(404).json("something went wrong")
    })//handle error api


    app.use(globalerrorhandlingmiddleware)//global error handling that handles throw error shape

    // const port: number = 3003
    app.listen(port, () => {
        console.log(`app is listening on port ${port}`);

    })//listen on port

}

export default bootstrap