import { DomainEvent } from "../../domain/events/events.js"
import { sendEmailMock } from "./email.js"
import { saveToDatabaseMock } from "./database.js"

export type Observer = (event: DomainEvent) => void


const observers: Observer[] = []

observers.push(sendEmailMock)
observers.push(saveToDatabaseMock)

export function emitEvent(event: DomainEvent) {
    for (const observer of observers) {
        observer(event)
    }
}
