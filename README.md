# Vitro Apparel 3D

Apple Liquid Glass 3D clothing and jersey mockup studio powered by Three.js WebGL and our custom **`.vitro`** garment file format.

## Custom File Format (`.vitro`)

Every garment in `garments/` is defined using our own declarative `.vitro` file type:

```text
@vitro 1.0
garment "Oversized Boxy Tee" {
  id: "oversized-tee"
  silhouette: tee
  gsm: 240
  fabric: cotton
  body_color: "#16181d"
  trim_color: "#1f232b"
  roughness: 0.84
  front_zone: [0.0, 0.12, 1.12, 1.32]
  back_zone: [0.0, 0.14, 1.18, 1.38]
}
```

### How to Add Your Own Clothing File in GitHub
1. Add a new `.vitro` file inside `garments/` (for example, `garments/boxy-longsleeve.vitro`).
2. Add its path to `garments/catalog.json`.
3. Commit to `main` — Vercel automatically redeploys and loads your new garment on the left Liquid Glass rail.
4. You can also drag-and-drop any `.vitro` file (or PNG/JPG artwork) directly onto the live website.

## About the Blood Language Spec (`compiler/vitro_garment.blood`)
Browsers execute JavaScript and WebGL rather than native Blood binaries, so the live Vercel app uses a zero-dependency browser `.vitro` parser (`index.html`) + Three.js PBR renderer. The repository also includes `compiler/vitro_garment.blood` written in the **Blood** programming language (using structs, enums, and algebraic effects) as the formal `.vitro` schema & validator reference.
