# Prepare an application: documents and a draft letter

cv.lv · 2 commands: run, close · checked 2026-12-25, 0 jobs, tried once by us with an invented person · saves a file on the user's computer, sends nothing · traps: [map](../map.md)

1. **Read the ad:** get the task `read-ads` (`site cv.lv read-ads`), then `run cv.lv/read-ads new "https://www.cv.lv/lv/search?limit=1&offset=0" "Q = {ads: ['NUMBER'], text: 6000}"`. A picture ad: run the printed command, then `shot`
   - Ended or gone? Say so and stop
2. **From the ad, write down:** documents asked for (CV, letter, diploma, certificate, pay wish; "none named" if so), language of the application, end date, what the subject line must say, how to apply, each need
3. **Ask the user for the facts,** all in one message, only what this ad needs: work so far and years, education, languages and level, licences, why this job, from when, pay wish if asked, language of the letter. A CV file: read it only if they give you its path; it stays on this computer
4. **Compare:** each need: fits / doesn't fit / the user hasn't said. Never hide a gap from the user
5. **Write the letter** in Latvian, English or Russian: the user's choice, else the language the ad asks for, else that of the ad
   - 80 to 200 words, shorter when there are few facts: which job, the 2 or 3 needs the user fits with their own facts, why this employer, from when, polite end
   - **Only facts the user gave.** Nothing invented or made bigger; what is missing stays as `[...]`
   - A need the user doesn't fit: leave it out of the letter or, if they want, say how they will learn it. Tell them which
   - No birth date, personal code, family, health or photo unless the user wants it
   - Greeting without a name, `Labdien!`; the user adds the name from the ad
6. **Save it** as `~/.web-playbook/applications/NAME.md`: title, employer, link, end date, how to apply, documents as a tick list, needs with fits or gaps, open questions, letter, date. No name, phone or e-mail of the contact person: write "contact: on the ad"
   - In Latvian, words change with the person (gatavs, gatava): ask which
7. **Show it to the user, then STOP.** They check it, press "Pieteikties" or write the e-mail themselves. Never open the form, never upload or send

- **Not known:** what the form on cv.lv asks for. Its terms name: name, e-mail, phone, letter, files
- **Tell the user:** the letter, what is still missing, documents to get ready, the end date, how to apply with the link, where the file is, and that nothing was sent
