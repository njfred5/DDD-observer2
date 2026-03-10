import { v4 as uuidv4 } from "uuid"
import {
    createProduct,
    createPrice,
    createQuantity,
    reduceStock
} from "./domain/product/factories.js"

console.log("=== START TESTS ===")


try {
    const product = createProduct(
        uuidv4(),
        "GiftCard",
        createPrice(25)
    )

    console.log("Product created successfully:")
    console.log(product)


    const updated = reduceStock(product, createQuantity(2))
    console.log("Stock updated:")
    console.log(updated)

} catch (error) {
    if (error instanceof Error) {
        console.error("❌ Error:", error.message)
    }
}



console.log("\n=== WRONG DATA TESTS ===")


try {
    createProduct(uuidv4(), "GiftCard", createPrice(-10))
} catch (error) {
    console.error("Caught negative price error:", (error as Error).message)
}


try {
    createProduct(uuidv4(), "InvalidType", createPrice(20))
} catch (error) {
    console.error("Caught invalid product type error:", (error as Error).message)
}


try {
    const p = createProduct(uuidv4(), "GameKey", createPrice(30))
    reduceStock(p, createQuantity(999)) // impossible
} catch (error) {
    console.error("Caught stock error:", (error as Error).message)
}

console.log("\n=== END TESTS ===")
