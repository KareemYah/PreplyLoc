# Entity Relationship Diagram

```mermaid
erDiagram
    User ||--o{ Booking : creates
    User ||--o{ Review : writes
    User ||--o{ Conversation : initiates
    TutorProfile ||--o{ AvailabilitySlot : has
    TutorProfile ||--o{ Booking : teaches
    TutorProfile ||--o{ Review : receives
    TutorProfile ||--o{ Conversation : participates
    Booking ||--|| Payment : has
    Booking ||--|| LessonRoom : uses
    Booking ||--o{ Review : generates
    Conversation ||--o{ Message : contains
```
