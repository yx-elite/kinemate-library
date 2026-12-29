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
</table>

More models are coming.

## Use a model

- **In Kinemate:** choose **Try the sample machine** on the welcome page, or **Getting started** in your menu. The app downloads the model by itself.
- **In a CAD program:** open the model's page, download its STEP file and import it.

## Licence and credit

Every model here is under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). You may use, change and share it, also in commercial work. When you share it, or something you made with it, give credit, link to the licence and say what you changed:

> Palletizing cell PZ-2400 by Yi Xian, Kinemate, CC BY 4.0

The models are samples. They are not checked for safety or for production, so don't build a real machine from one without your own engineering. Kinemate itself is under Apache 2.0.

## How the library is kept

- Each model has a folder in `models/`, with its page, its pictures and `model.json`.
- The large files are in the [releases](https://github.com/yx-elite/kinemate-library/releases), one release for each edition of a model, such as `palletizing-cell-1`. A published edition never changes. A change to a model is a new edition.
- The release `list` holds one small file, `list.json`. The app reads it to find the newest edition of every model. `node make-list.mjs` makes it from the folders.
