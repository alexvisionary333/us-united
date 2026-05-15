# Update Event Dates

Use this when an event date changes (30 For US, National Unity Day, Holiday Spectacular).

## Prompt

```
Update [EVENT NAME] date in data/site-config.json to [NEW DATE].

The new date is: [e.g. June 4, 2026]
Display format: [e.g. "Wednesday, June 4, 2026"]

Verify the new date renders correctly everywhere it appears on the site:
- Homepage
- The relevant program page
- Unity Events hub page
- Any other location

Show me the changes before committing.
```

## Fields you can update in site-config.json

- `events.30ForUs.date` — 30 For US date
- `events.nationalUnityDay.date` — National Unity Day date
- `events.holidaySpectacular.date` — Holiday Spectacular date
