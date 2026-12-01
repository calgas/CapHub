# CapHub 3.0

Winding, potting, zinc and discharge calculations for metallised polypropylene film capacitors, with a to-scale 3D view of the element. CALGAS Capacitors, Navsari.

Open: https://calgas.github.io/CapHub/ (PIN needed; it is set in the CapHub sheet).

## Calculators
- **Element**: one winding from its capacitance, with the can and the resin to pot it.
- **kVAr**: rating to capacitance (delta, star or single phase) and the winding for each phase.
- **Concentric**: two or three windings one over the other, by µF or from a kVAr rating.
- **Flat**: a winding pressed flat and the box it packs into.
- **Zinc**: zinc sprayed on both ends, and the wire to load.
- **Discharge**: the resistor that brings the capacitor down to a safe voltage in time (IEC 60831-1 / IS 13340-1, or UL 810).
- **Matrix**: many elements at once, with CSV download.
- **Designs**: saved designs, shared through the CapHub sheet for everyone with the PIN.
- **Formulas**: every formula both ways, and a self-test.

## Two ways to calculate
- **Real-world physics** (default): exact constants, winding fill, BOPP film data, sprayed-zinc density and deposit efficiency, the IEC discharge rule with an E24 resistor and power at 1.1 × U. Materials can be changed in Settings.
- **Workbook formulas**: the same numbers as Cap_Formula.xlsx, to check old tickets.

## Files
- `index.html`: the whole app (built from `caphub/web/src` in the private apps-backend repo).
- `sw.js`, `manifest.json`, `icons/`: install and offline support.
- `vendor/three-lite.js`: a trimmed build of three.js r170 (MIT, see `vendor/three-LICENSE`).
- `fonts/archivo.woff2`: Archivo (SIL Open Font License, see `fonts/OFL.txt`).

Film drawings and saved designs are not in this repository; the app loads them from the CapHub sheet after the PIN.
