import { DomainEvent } from "../../domain/events/events.js"
import { sendEmailMock } from "./email.js"
import { saveToDatabaseMock } from "./database.js"

export type Observer = (event: DomainEvent) => void

// List of observers
const observers: Observer[] = []

// Register observers
observers.push(sendEmailMock)
observers.push(saveToDatabaseMock)

// Emit event to all observers
export function emitEvent(event: DomainEvent) {
    for (const observer of observers) {
        observer(event)
    }
}
