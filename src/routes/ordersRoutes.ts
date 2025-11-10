import { Router } from "express";
import { OrderController } from "@/controllers/ordersController"

const orderRoutes = Router()

const orderController = new OrderController()

orderRoutes.post("/", orderController.create)
orderRoutes.get("/session-table/table_session_id", orderController.index)

export {orderRoutes}
