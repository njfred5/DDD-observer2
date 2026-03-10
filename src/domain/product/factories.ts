import { ProductId, ProductName, PriceNumber, StockLevel, Quantity } from "./types"
import { Product } from "./product.js"
import { emitEvent } from "../../infrastructure/observers/observer.js"

// PRICE
export function createPrice(value: number): PriceNumber {
    if (value <= 0) throw new Error("Price must be positive")
    return value as PriceNumber
}

// STOCK
export function createStockLevel(value: number): StockLevel {
    if (value < 0) throw new Error("Stock cannot be negative")
    return value as StockLevel
}

// QUANTITY
export function createQuantity(value: number): Quantity {
    if (value <= 0) throw new Error("Quantity must be > 0")
    return value as Quantity
}

// PRODUCT CREATION
export function createProduct(
    id: string,
    name: string,
    price: PriceNumber
): Product {
    const allowed = ["GiftCard", "GameKey", "Subscription"]

    if (!allowed.includes(name)) {
        throw new Error("Invalid product type")
    }

    const product: Product = {
        id: id as ProductId,
        name: name as ProductName,
        price,
        stock: createStockLevel(10),
    }

    emitEvent({
        type: "ProductCreated",
        product,
    })

    return product
}

// REDUCE STOCK
export function reduceStock(product: Product, quantity: Quantity): Product {
    const newLevel = product.stock - quantity

    if (newLevel < 0) throw new Error("Not enough stock")

    const updated: Product = {
        ...product,
        stock: createStockLevel(newLevel),
    }

    emitEvent({
        type: "StockReduced",
        productId: product.id,
        newLevel: updated.stock,
        quantity,
    })

    return updated
}
