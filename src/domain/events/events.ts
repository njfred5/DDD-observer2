import { Product } from "../product/product.js"
import { ProductId, StockLevel, Quantity } from "../product/types.js"


export type ProductCreatedEvent = {
    type: "ProductCreated"
    product: Product
}


export type StockReducedEvent = {
    type: "StockReduced"
    productId: ProductId
    newLevel: StockLevel
    quantity: Quantity
}


export type DomainEvent = ProductCreatedEvent | StockReducedEvent
