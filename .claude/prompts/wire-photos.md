# Wire New Photos

Use this when you've added new team member photos, sheriffs photos, or any photo to the site.

## Steps

1. Drop the new photo file in the correct folder:
   - Team / Management / Board photos → /public/images/uploads/management/
   - Champions photos → /public/images/uploads/champions/
   - SUN-related photos → /public/images/uploads/sun/
   - Sheriffs individual photos → /public/images/uploads/sun/sheriffs/
   - Adam speaker photos → /public/images/uploads/adam/
   - Unity Seats venue photos → /public/images/uploads/unity-seats/
   - National Unity Day assets → /public/images/uploads/national-unity-day/

2. Filename: doesn't need to be perfect. Lowercase + hyphens preferred (e.g. `jane-smith.jpg`) but Claude Code can match loose filenames.

## Prompt

```
I added new photo(s) to /public/images/uploads/<folder>/. Filename(s): [LIST FILES OR JUST SAY "you'll find them"].

Wire them to the right slots:
- [e.g. "Jane Smith joining Champions" or "new SUN logo to replace the current one"]

Use encodeURI() on the file path. Verify the photo renders in the right spot. Show me the change before committing.
```
