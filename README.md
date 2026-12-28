<picture><source media="(prefers-color-scheme: dark)" srcset="docs/logo-dark.svg"><img alt="DOCSology" src="docs/logo-light.svg" width="360"></picture>

*[Português](README.pt.md)*

Church songbooks with chords: import the document you already have, fix what needs fixing, change keys, and get every song on one page. Free of any church's content: it starts empty.

![Editor](docs/en/editor.png)
![Hymnals](docs/en/hymnals.png)
![Print](docs/en/print.png)
![Export](docs/en/export.png)
![Study](docs/en/study.png)
![Worship Mode](docs/en/worship.png)

## Install
Download the newest `DOCSology-…-Setup.exe` from the [releases](https://github.com/ismaelmatoso/docsology-app/releases/latest) and open it (Windows 10 or later, 64 bits). It asks for no administrator rights. If Windows says it does not know the program, press **More info** and **Run anyway**: it is not signed yet.

From then on it updates itself: a new version is fetched in the background and comes in the next time you open it. **Help** has a button to look now and a switch to turn this off.

## On a Phone or Tablet
Open [the page of the program](https://ismaelmatoso.github.io/docsology-app/) once and add it to the home screen (**Share**, **Add to Home Screen** on an iPhone or iPad; **⋮**, **Add to Home screen** on Android). Then open your `.dxgy` in **File**. It works without internet from then on, and the songs stay on that device.

## Use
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
11. **Import** also takes the `.dxgy` of another church: songs you already have are marked, side by side with yours.
12. **Worship Mode**, under the page, shows a song to play from: one part at a time, as large as it fits, or the whole song. Arrows, a page-turning pedal or a swipe move along; the metronome and the tuner are there too.
13. **Undo** and **Redo** go back and forth.
14. **Colours and Type** changes the colours, the typeface (any one installed on the computer) and the frame around choruses and bridges. The last two buttons at the top change the appearance and the language.

**Help** answers the common questions and has a **Guided Visit** with example songs.

Everything works without internet. It is used only when you press **Search Video**, **Watch Video**, **Search Online** or **Check Online**, whose page opens inside the window, and to ask GitHub, on opening, whether there is a newer version. Nothing about you or your songs is sent. See the [privacy policy](https://ismaelmatoso.github.io/docsology-app/privacy.html).

**If an antivirus stops the program:** it is not signed yet, so some of them (Avast, for one) hold each new version while they analyse it. Wait for that to finish, or add `%LOCALAPPDATA%\Programs\DOCSology` to its exceptions. Songs are kept elsewhere and are not affected.

Songbooks are `.dxgy` files. On Windows a double click on one opens it.

Work is saved by itself. A dated safety copy is made each day, and whenever songs are deleted: the ten newest stay, and one a day for thirty days.

## Licence
[AGPL-3.0](LICENSE). Fonts, dictionaries and libraries keep their own, in [licenses](licenses). What is new in each version: [CHANGELOG.md](CHANGELOG.md).
