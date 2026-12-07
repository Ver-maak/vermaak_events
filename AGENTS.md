# Project conventions

- Payment-link question placement is stored per question in `custom_fields`; use the shared placement helper to preserve legacy end placement and question order without changing payment validation.
- Store ticket banner URLs in events.feature_flags.ticket_banner_url and resolve them with the shared ticketDesign helper; this preserves existing event permissions and avoids schema changes for presentation settings.