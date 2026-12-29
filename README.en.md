<p align="center"><img src="docs/en/banner.svg" alt="DOCSology: every song on one page, every chord on its syllable" width="100%"></p>

<p align="center"><a href="README.md">Português</a> · <b>English</b></p>

<p align="center">
<a href="https://github.com/ismaelmatoso/docsology-app/releases/latest"><img alt="version" src="https://img.shields.io/github/v/release/ismaelmatoso/docsology-app?style=flat-square&label=version&color=0C6874"></a>
<a href="https://github.com/ismaelmatoso/docsology-app/releases/latest"><img alt="Windows 10+" src="https://img.shields.io/badge/Windows-10%2B-2B7A8B?style=flat-square"></a>
<a href="https://ismaelmatoso.github.io/docsology-app/"><img alt="Phone and tablet" src="https://img.shields.io/badge/Phone%20and%20tablet-in%20the%20browser-2B7A8B?style=flat-square"></a>
<img alt="works offline" src="https://img.shields.io/badge/works%20offline-3F6B57?style=flat-square">
<img alt="free, no ads" src="https://img.shields.io/badge/free%2C%20no%20ads-3F6B57?style=flat-square">
<a href="LICENSE"><img alt="AGPL-3.0" src="https://img.shields.io/badge/licence-AGPL--3.0-5B6770?style=flat-square"></a>
<a href="https://ko-fi.com/ismaelmatoso"><img alt="Ko-fi" src="https://img.shields.io/badge/Ko--fi-Support-FF5E5B?style=flat-square&logo=ko-fi&logoColor=white"></a>
</p>

**DOCSology** is a free program for church songbooks with chords. Give it the Word document you already have, with years of songs, keys and different layouts, and it separates the songs, puts each chord over its syllable, points out what is wrong and fits each one on a single page.

Then change key with a click, print a booklet, take the words to the projector, practise at home and play from the screen. It starts empty: each church brings its own songs.

<p align="center"><a href="https://github.com/ismaelmatoso/docsology-app/releases/latest"><b>Download for Windows</b></a> &nbsp;·&nbsp; <a href="https://ismaelmatoso.github.io/docsology-app/"><b>Open on a Phone or Tablet</b></a></p>

<img src="docs/en/editor.png" alt="The editor: the list, the page of the song and the tools for key and review" width="100%">

## Who It Is For

| | With DOCSology… |
|---|---|
| 🎸 **Players** | see the song in their key, with a capo or simple chords, and the shapes for guitar and piano |
| 🎤 **Singers** | have clean, checked words, the same as everybody else’s, on paper or on a phone |
| 📽️ **Projection** | takes everything to Holyrics, OpenLP and others, already split into slides, with no copy and paste |
| 📚 **Whoever keeps it** | stops fighting with Word: indexes, themes, numbers and pages make themselves |

## What It Does

<table>
<tr>
<td width="50%" valign="top"><img src="docs/en/worship.png" alt="Worship Mode" width="100%"><br><b>Worship Mode</b><br><sub>One part at a time, as large as it fits. Move on with the arrows, a pedal or a finger.</sub></td>
<td width="50%" valign="top"><img src="docs/en/study.png" alt="Study" width="100%"><br><b>Study</b><br><sub>Chords on guitar and piano, and practice where the words move along with you. With a metronome and a tuner.</sub></td>
</tr>
<tr>
<td width="50%" valign="top"><img src="docs/en/print.png" alt="Print" width="100%"><br><b>Print</b><br><sub>A4 or an A5 booklet to fold, with chords or words only, with an index and a thematic index.</sub></td>
<td width="50%" valign="top"><img src="docs/en/export.png" alt="Export" width="100%"><br><b>Export</b><br><sub>Holyrics, Word, PDF, ChordPro, OpenLP and more. Chords go along as comments, for the musicians only.</sub></td>
</tr>
<tr>
<td width="50%" valign="top"><img src="docs/en/hymnals.png" alt="Hymnals" width="100%"><br><b>Hymnals</b><br><sub>The hymnals you import stay at hand, offline. Each hymn enters the songbook with one click.</sub></td>
<td width="50%" valign="top"><img src="docs/en/phone.png" alt="On a Phone" width="46%"><br><b>On a Phone</b><br><sub>The same song, fitted to the screen of whoever is playing.</sub></td>
</tr>
<tr>
<td colspan="2" valign="top"><img src="docs/en/group.png" alt="Shared Songbook" width="100%"><br><b>Shared Songbook</b><br><sub>The same songbook on every device of the worship team. Invite with a link or a QR code, approve each person and decide who changes songs and who only sees them. It is kept in the church’s Google Drive, encrypted.</sub></td>
</tr>
</table>

**And also:** checks spelling, grammar and reverential capitals (*Your*, *Lord*) in Portuguese and English · simplifies chords · keeps comments for the musicians · changes the key of a single part · has light, dark and pure black colours.

```mermaid
flowchart LR
  A["Word, PDF, text,<br/>ChordPro"] --> D(["DOCSology"])
  B["Holyrics, OpenLP,<br/>SongSelect and others"] --> D
  C["Hymnals"] --> D
  D --> E["A4, A5 booklet, PDF"]
  D --> F["Projection"]
  D --> G["Worship Mode<br/>and phone"]
  D --> H["Practice"]
  D <--> I["Worship team"]
```

## Install

**On a computer** (Windows 10 or later, 64-bit)

1. Download `DOCSology-…-Setup.exe` from the [latest version](https://github.com/ismaelmatoso/docsology-app/releases/latest) and open it. It does not ask for administrator rights.
2. If Windows says it does not know the program, press **More info** and **Run anyway**: it is not signed yet.
3. From then on it updates itself: a new version comes in the next time you open it. **Help** lets you check now or turn this off.

**On a phone or tablet**, to play and look things up

1. Open [the page of the program](https://ismaelmatoso.github.io/docsology-app/) and add it to the home screen: **Share**, **Add to Home Screen** on iPhone or iPad; **⋮**, **Add to Home screen** on Android.
2. In **File**, open your `.dxgy`; or open the invitation link, if your church has a group. From then on it works offline.

<details>
<summary><b>Did an antivirus stop the program?</b></summary>
<br>

As it is not signed yet, some of them (Avast, for one) hold each new version while they analyse it. Wait for that to finish, or add `%LOCALAPPDATA%\Programs\DOCSology` to its exceptions. Songs are kept elsewhere and are not affected.

</details>

## Start

1. Press **Import** and choose your document. In Word, the name of each song should use the *Heading 1* style.
2. Go through **To Review**: **Apply All** makes the certain corrections and the doubts wait for you.
3. Change key, print, export or open **Worship Mode**.

Nothing to import yet? **Help** has a **Guided Visit** with example songs.

<details>
<summary><b>Full Guide, Feature by Feature</b></summary>
<br>

1. **Import** a `.docx` where each song name uses the *Heading 1* style, a PDF with text, a chord sheet or ChordPro file (`.txt`, `.cho`), or songs from another program: Holyrics (`.json`, `.mufl`), OpenLP, OpenSong, EasiSlides, VideoPsalm, Datasoul, SongSelect (`.usr`) or EasyWorship (`.txt`).
2. Compare the file with *In the App*, choose the songs, then import. To add one copied from a site, use **Paste Lyrics or Chords**.
3. Work through **To Review**. **Apply All** makes the safe fixes; the unsure ones wait for you. When a chorus is written out several times without a name, the app asks whether it is the chorus. Spelling is checked offline, in British or American English and in Portuguese from Portugal or Brazil; **Spelt Right** teaches it a word.
4. Drag chords, or click one and use the arrows. Click anything at the top of the page, or a section name, to edit it; there you also change what the part is, merge it with its neighbours or split it, and leave comments for the musicians, which are never projected. To repeat a part somewhere, only its name is needed. The bar under the page goes to the previous or next song and changes its size (also Ctrl and the mouse wheel); drag an empty area to move it.
5. **Hymnals** keeps the hymnals you import (OpenLyrics files or a `.zip` hymn bank). Each hymn shows once, with the other books' versions beside it, and joins the songbook in one click.
6. **Print** makes the songbook, one song or one theme: A4 with chords, or an A5 booklet with chords or with words only, with a title index and a theme index. **Save PDF** gives the same pages as a file.
   - The booklet comes out on A4 sheets, on both sides, flipped on the short edge; fold the pile in half.
   - On A5 a long song may take two facing pages. If it would start on the right, the app says so and offers another number.
7. **Export** makes a DOCSology copy to back up or share, a Word document with one song per page, a ChordPro file, files for OpenLP, OpenSong, EasiSlides, VideoPsalm, Datasoul or plain text, or a file for **Holyrics**: two lines per slide, or as many as you choose, sections never mixed, chords as comments above each line. The steps to follow in Holyrics are shown after saving.
8. **Study** shows the chords of a song on guitar, piano or both, on a sheet to print or present. **Practice** plays along: the words go by syllable by syllable at the speed you choose, line by line if you like, and **Mark the Rhythm** teaches it how long each chord lasts. There is a **metronome** and a **tuner** for voice, guitar and piano. The songbook only changes when you press **Keep in the Song**. Names can be C D E or Do Re Mi.
9. **Select**, under the list, ticks songs to give them themes, print them, export them or delete them.
10. **File** opens songbooks and says where yours is kept: only inside the program, or in a `.dxgy` file of your own (OneDrive, a USB drive), which then gets every change by itself. It also has the recent ones and the safety copies.
    - If the file is missing, you go on working and it catches up later. If another computer changed it as well, the app asks which version to keep and saves the other.
    - **Share with a Group** puts the same songbook on every device. Whoever starts it signs in with the church’s Google account and sends an invitation with an end date. Whoever gets it writes their name and sends back a request, and is in only once it is accepted. A **User** sees, practises and prints, with no Google account. A **Manager** changes songs and invites users. An **Admin** does everything. Phones are for seeing and practising; songs are changed on a computer.
    - Nothing is tied to one person: **Pass On Control** gives the group to a new owner and **Change Google Account** takes the file to another account, with nobody having to join again.
    - **Switch Profile** keeps several profiles on one device. If the computer is lost, **Recover with the Google Account** gives owners, admins and managers their place back.
    - If two people change the same song, the app shows both versions and you choose.
11. **Import** also takes the `.dxgy` of another church: songs you already have are marked, side by side with yours.
12. **Worship Mode**, under the page, shows a song to play from: one part at a time, as large as it fits, or the whole song. Arrows, a page-turning pedal or a swipe move along; the metronome and the tuner are there too.
13. **Undo** and **Redo** go back and forth.
14. **Colours and Type** changes the colours, the typeface (any one installed on the computer) and the frame around choruses and bridges. The last two buttons at the top change the appearance and the language.

</details>

## Your Songs Are Yours

* **They stay with you.** The songbook is on your computer, inside the program or in a `.dxgy` file wherever you like. On Windows a double click opens it.
* **They save themselves.** There is a safety copy each day and another whenever songs are deleted: the ten newest stay, and one a day for thirty days.
* **Everything works offline.** The internet is used only when you press **Search Video**, **Watch Video**, **Search Online** or **Check Online**, and to ask GitHub, on opening, whether there is a newer version. In a group, also to sync; with no connection it goes later.
* **Nothing leaves without you wanting it.** Songs leave the computer only if you share them, and then go encrypted to the Google Drive of whoever started the group. See the [privacy policy](https://ismaelmatoso.github.io/docsology-app/privacy.html) and the [terms](https://ismaelmatoso.github.io/docsology-app/terms.html).

Found a mistake, or is something missing? [Write here](https://github.com/ismaelmatoso/docsology-app/issues). What changed in each version is in [CHANGELOG.md](CHANGELOG.md).

## Licence

[AGPL-3.0](LICENSE): free to use, study and share; modified versions must stay open. Fonts, dictionaries and libraries keep their own licences, in [licenses](licenses). The songs in the pictures were written for this project.

## Support the Project

DOCSology is free and has no ads. If it saves your worship team hours of Word, you can help with a coffee. It is optional: everything works the same without it.

<p align="center"><a href="https://ko-fi.com/ismaelmatoso"><b>☕ ko-fi.com/ismaelmatoso</b></a></p>
