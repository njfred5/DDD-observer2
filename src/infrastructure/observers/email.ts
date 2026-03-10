import { DomainEvent } from "../../domain/events/events.js"

export const sendEmailMock = (event: DomainEvent) => {
    console.log(`[EMAIL] Event received: ${event.type}`)
}
