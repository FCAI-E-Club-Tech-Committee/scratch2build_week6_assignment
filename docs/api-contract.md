Role:Backend & Data Lead
branch:feature/api-integration
content: apiService.js, app.js

Field: id / title / category / status / createdAt
Type: string / string / string / string / string
Required: Auto-Generated / yes / yes / yes / Auto-Generated
constraints: Unique record identifier / Non-empty trimmed string / Non-empty trimmed string / Allowed values: `"open"`, `"in_progress"`, `"completed"`/ ISO 8601 timestamp

Method: 
| `GET` | `/api/v1/activities` | List all activity records (supports optional filtering) | `200 OK` |

| `GET` | `/api/v1/activities/:id` | Get a single activity record by `id` | `200 OK` |

| `POST` | `/api/v1/activities` | Create a new activity record | `201 Created` |

| `PUT` | `/api/v1/activities/:id` | Update an existing activity record by `id` | `200 OK` |

| `DELETE` | `/api/v1/activities/:id` | Delete an activity record by `id` | `200 OK` |

GET /api/v1/activities: Fetches the list of records (with optional query filters like category, status, or search).

GET /api/v1/activities/:id: Fetches one specific record by its id (or returns 404 Not Found if missing).

POST /api/v1/activities: Creates a new record from a JSON request body and returns the new record with 201 Created (or 400 Bad Request if validation fails).

PUT /api/v1/activities/:id: Updates an existing record's fields without changing id or createdAt.

DELETE /api/v1/activities/:id: Removes a record by id and confirms deletion.
