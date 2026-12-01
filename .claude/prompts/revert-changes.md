# Revert a Recent Change

If a change you published broke the site or looks wrong.

## Fastest way (no Claude needed)

1. On GitHub, open the repo's **Pull requests** tab → **Closed**, and open the pull request that made the change.
2. Click **Revert** near the bottom of the page. GitHub opens a new pull request that undoes it.
3. Click **Merge pull request**. The site goes back to how it was in about 2 minutes.

## Or ask Claude

```
Undo the change from [DESCRIPTION, e.g. "the 30 For US date update"]. Show me what the revert undoes, then follow the publishing workflow so I can check the preview before merging.
```

If you need to go further back:

```
Show me the last 5 changes that went live. Then undo everything after [DESCRIPTION] and follow the publishing workflow.
```
