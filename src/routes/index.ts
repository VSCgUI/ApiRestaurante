import { Router } from "express";

import { tablesSessionsRoutes } from "./tablesSessionsRoutes";
import { productsRoutes } from "./productsRoutes";
import { tablesRoutes } from "./tablesRoutes";
import { orderRoutes } from "./ordersRoutes";

const routes = Router()
routes.use("/tables-sessions", tablesSessionsRoutes)
routes.use("/products", productsRoutes)
routes.use("/tables", tablesRoutes)
routes.use("/orders", orderRoutes)

export {routes}