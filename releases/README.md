# Release notes

The Release workflow attaches notes to every GitHub release.

To write notes for version `X.Y.Z`, add a file at `releases/vX.Y.Z.md`.
The file name must match the release tag and the version in `package.json`.
Commit the file before you push the tag. The workflow reads files from the tag.

- If `releases/vX.Y.Z.md` exists, the workflow uses it as the release notes.
- If it is missing, GitHub generates the notes from the commits and pull requests.
- If a draft release already exists, the workflow updates its notes from the file.

## How to add notes

1. Copy `TEMPLATE.md` to `releases/vX.Y.Z.md`.
2. Fill in the changes that people will see.
3. Commit the file with the release.
4. Push the tag, for example `git push origin v0.9.7`.

Keep each bullet short. Put the most useful change first.
