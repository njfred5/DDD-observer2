import { Product } from "../product/product"
import { ProductId, StockLevel, Quantity } from "../product/types"

// When a product is created
export type ProductCreatedEvent = {
    type: "ProductCreated"
    product: Product
}

// When stock is reduced (a key is purchased)
export type StockReducedEvent = {
    type: "StockReduced"
    productId: ProductId
    newLevel: StockLevel
    quantity: Quantity
}

// Union of all domain events
export type DomainEvent = ProductCreatedEvent | StockReducedEvent
