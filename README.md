<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="images/library-dark.webp">
    <img alt="Kinemate library: 3D models, free to use. A palletizing cell with a yellow robot, a stack of pallets and a full pallet of cartons" src="images/library-light.webp" width="100%">
  </picture>
</p>

<p align="center">
  3D models for <a href="https://github.com/yx-elite/kinemate">Kinemate</a>, the desktop app that puts a STEP file in motion.<br>
  Every model is also a plain STEP file for any CAD program.
</p>

<p align="center">
  <a href="LICENSE"><img alt="Licence: CC BY 4.0" src="https://img.shields.io/badge/licence-CC_BY_4.0-C6F432?labelColor=0B0B0C"></a>
  <img alt="Commercial use allowed" src="https://img.shields.io/badge/commercial_use-allowed-2EA043?labelColor=0B0B0C">
</p>

<p align="center">
  <b><a href="#models">Models</a></b> ·
  <a href="#use-a-model">Use a model</a> ·
  <a href="#licence-and-credit">Licence and credit</a> ·
  <a href="#how-the-library-is-kept">How it is kept</a>
</p>

## Models

<table>
  <tr>
    <td width="54%">
      <a href="models/palletizing-cell">
        <picture>
          <source media="(prefers-color-scheme: dark)" srcset="models/palletizing-cell/images/cell-dark.webp">
          <img alt="The palletizing cell: a robot behind a yellow fence stacks cartons on a pallet" src="models/palletizing-cell/images/cell-light.webp" width="100%">
        </picture>
      </a>
    </td>
    <td>
      <h3><a href="models/palletizing-cell">Palletizing cell PZ-2400</a></h3>
      A robot takes cartons from a conveyor and stacks 24 of them on a pallet.<br><br>
      10,264 parts · two grippers · recorded motion<br><br>
      <b><a href="https://github.com/yx-elite/kinemate-library/releases/tag/palletizing-cell-1">Download</a></b> · <a href="models/palletizing-cell">Details</a>
    </td>
  </tr>
  <tr>
    <td width="54%">
      <a href="models/rotary-assembly">
        <picture>
          <source media="(prefers-color-scheme: dark)" srcset="models/rotary-assembly/images/machine-dark.webp">
          <img alt="The rotary assembly machine: a white base, a clear guard, and a round table with eight stations inside" src="models/rotary-assembly/images/machine-light.webp" width="100%">
        </picture>
      </a>
    </td>
    <td>
      <h3><a href="models/rotary-assembly">Rotary assembly machine RA-800</a></h3>
      A round table with eight stations puts a small air pressure regulator together.<br><br>
      4,215 parts · two designs to compare · three cycles<br><br>
      <b><a href="https://github.com/yx-elite/kinemate-library/releases/tag/rotary-assembly-1">Download</a></b> · <a href="models/rotary-assembly">Details</a>
    </td>
  </tr>
  <tr>
    <td width="54%">
      <a href="models/telescopic-amr">
        <picture>
          <source media="(prefers-color-scheme: dark)" srcset="models/telescopic-amr/images/vehicle-dark.webp">
          <img alt="The telescopic AMR: a white vehicle with two orange and black forks, raised and partly out" src="models/telescopic-amr/images/vehicle-light.webp" width="100%">
        </picture>
      </a>
    </td>
    <td>
      <h3><a href="models/telescopic-amr">Telescopic AMR TA-600</a></h3>
      A vehicle with no driver takes a pallet from the floor and puts it into a low rack.<br><br>
      3,054 parts · with rack, pallets and motion<br><br>
      <b><a href="https://github.com/yx-elite/kinemate-library/releases/tag/telescopic-amr-1">Download</a></b> · <a href="models/telescopic-amr">Details</a>
    </td>
  </tr>
</table>

More models are coming.

## Use a model

- **In Kinemate:** choose **Try the sample machine** on the welcome page, or **Getting started** in your menu. The app downloads the palletizing cell by itself. From Kinemate 0.1.1 on, all models are in **Library**, in the sidebar.
- **In a CAD program:** open the model's page, download its STEP file and import it.

## Licence and credit

Every model here is under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). You may use, change and share it, also in commercial work. When you share it, or something you made with it, give credit, link to the licence and say what you changed. For example:

> Palletizing cell PZ-2400 by Yi Xian, Kinemate, CC BY 4.0

The licence is for the 3D models. It is not for the name Kinemate or its logo.
The models are samples. They are not checked for safety or for production, so don't build a real machine from one without your own engineering. Kinemate itself is under Apache 2.0.

## How the library is kept

- Each model has a folder in `models/`, with its page, its pictures and `model.json`. The first picture shows only the machine, with nothing round it and the same free room as the others. The app shows the same picture.
- The large files are in the [releases](https://github.com/yx-elite/kinemate-library/releases), one release for each edition of a model, such as `palletizing-cell-1`. A published edition never changes. A change to a model is a new edition.
- The release `list` holds one small file, `list.json`. The app reads it to find the newest edition of every model that has a file for the app. `node make-list.mjs` makes it from the folders and from `tags.json`, the names of the tags. Push new pictures before the list: it holds their SHA-256.
