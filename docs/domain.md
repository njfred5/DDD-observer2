# Domain: Digital Gift Cards & Game Keys

This project models a small digital store that sells:
- Gift cards (Steam, PlayStation, Xbox, Nintendo)
- Game activation keys (Steam, Epic, Ubisoft)
- Subscription codes (PS Plus, Xbox Game Pass)

Each product has:
- A unique ID
- A product name
- A price
- A stock level (number of codes available)

Business rules:
- Price must always be positive.
- Stock cannot be negative.
- Product name must be one of the allowed categories.
- When a product is created, a domain event is emitted.
- When stock is reduced (a key is purchased), a domain event is emitted.
- Observers react to events (email mock, database mock).

The goal is to demonstrate:
- Smart constructors
- Branded types
- Domain events
- Observer pattern
- Error handling with try/catch
- Clean DDD folder structure
