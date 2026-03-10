import { DomainEvent } from "../../domain/events/events.js"

export const saveToDatabaseMock = (event: DomainEvent) => {
    console.log(`[DATABASE] Event saved: ${event.type}`)
}
