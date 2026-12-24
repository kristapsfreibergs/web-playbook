# Create a repo and add files

Last checked: 2026-12-24. Read [the site map](../site.md) first.

**Ask the user:** repo name, private or public, which files. Suggest private first: it can be made public later.

1. Check who is signed in (OWNER) and that the name is free.
2. Look through the files for passwords, tokens and personal data. Tell the user if you find any, and don't upload those.
3. `nav TAB "https://github.com/new?name=NAME&owner=OWNER&visibility=private&description=TEXT"` with spaces written as `+`
4. Check that the list shows the right name and "Choose visibility: Private", then click **Create repository**.
5. `nav TAB https://github.com/OWNER/REPO/upload`
6. For each file: `upload TAB '#upload-manifest-files-input' /full/path/FILE`, then wait until "Uploading" is gone from `text TAB`.
7. Check that every file is listed, `type TAB 'input[name=message]' "What this adds"`, then click **Commit changes**.

**Check it worked:** open `/OWNER/REPO` and compare the file list.

**Stop and ask:** before creating a public repo or making one public.
