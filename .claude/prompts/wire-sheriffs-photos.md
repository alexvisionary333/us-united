# Wire Sheriffs Photos

When Adam adds individual sheriff portrait photos to the SUN member list.

## Steps

1. Drop photo files in /public/images/uploads/sun/sheriffs/
2. Filenames: ideally firstname-lastname.jpg (e.g. chris-swanson.jpg), but loose match works

## Prompt

```
I added sheriff photos to /public/images/uploads/sun/sheriffs/.

For each photo, match it to the corresponding SUN member in data/sun-members.json by name (loose match) and add a "photo" field with the file path.

Update the MembersList component on /sheriff-unity-network so sheriffs with photos show a small thumbnail next to their name/title/location. Sheriffs without photos render as text-only (current behavior).

Use encodeURI() on file paths. Show me the changes before committing.
```
