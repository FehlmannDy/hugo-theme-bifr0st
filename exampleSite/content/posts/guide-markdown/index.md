---
title: "Guide Markdown du thème"
date: 2026-06-05
description: "Toutes les possibilités de mise en forme et leur rendu avec le thème Bifr0st."
tags: ["Markdown", "Tutoriel"]
cover: "cover.jpg"
---

Cet article est une **démonstration vivante** : chaque section montre d'abord le rendu, puis la source Markdown à recopier. Tout ce que vous voyez ici fonctionne tel quel avec le thème.

## Titres et ancres

Chaque titre (`##` à `######`) devient automatiquement un **lien d'ancrage** : survolez-le, l'URL pointe directement vers cette section. Pratique pour partager un passage précis.

```markdown
## Titre de niveau 2
### Titre de niveau 3
#### Titre de niveau 4
```

---

## Mise en forme du texte

On peut écrire en **gras**, en *italique*, en ***gras italique***, en ~~barré~~, et insérer du `code en ligne`. Les liens sont stylés et soulignés au survol, comme [le site de Hugo](https://gohugo.io/).

```markdown
**gras**, *italique*, ***gras italique***, ~~barré~~, `code en ligne`
[texte du lien](https://gohugo.io/)
```

---

## Listes

### Liste à puces (avec imbrication)

- Premier élément
- Deuxième élément
  - Sous-élément A
  - Sous-élément B
- Troisième élément

### Liste numérotée

1. Les images sont redimensionnées automatiquement
2. Converties en **WebP** (qualité 85)
3. Servies avec `srcset` pour les écrans haute densité

### Liste de tâches

- [x] Installer le thème
- [x] Créer un premier article
- [ ] Personnaliser le CV

```markdown
- Élément
  - Sous-élément

1. Étape une
2. Étape deux

- [x] Tâche faite
- [ ] Tâche à faire
```

---

## Citations

> Le design n'est pas seulement ce à quoi ça ressemble. Le design, c'est comment ça fonctionne.

```markdown
> Le design n'est pas seulement ce à quoi ça ressemble…
```

---

## Tableaux

| Style    | Largeur max | Usage                |
|----------|-------------|----------------------|
| `center` | 720 px      | Contenu d'article    |
| `full`   | 1960 px     | Paysages, bannières  |
| `card`   | 480 px      | Vignettes, portfolio |

```markdown
| Colonne A | Colonne B |
|-----------|-----------|
| valeur 1  | valeur 2  |
```

---

## Filets de séparation

Trois tirets sur une ligne (`---`) créent un séparateur horizontal, comme entre chaque section de cet article.

---

## Blocs de code

Chaque bloc affiche le **nom du langage** en haut à gauche et un bouton **Copier** à droite. Le surlignage de lignes se fait avec l'attribut `hl_lines` accolé au langage.

```go {hl_lines="3-4"}
func main() {
    modes := []string{"passion", "pro"}
    // Ces deux lignes sont surlignées
    mode := modes[0]
    fmt.Println("Mode actif :", mode)
}
```

Pour obtenir ce résultat, on précise le langage puis `{hl_lines="3-4"}` :

````markdown
```go {hl_lines="3-4"}
func main() {
    modes := []string{"passion", "pro"}
    // Ces deux lignes sont surlignées
    mode := modes[0]
    fmt.Println("Mode actif :", mode)
}
```
````

Un exemple Python, sans surlignage cette fois :

```python
def basculer(mode: str) -> str:
    """Bascule entre les deux faces du site."""
    return "pro" if mode == "passion" else "passion"

print(basculer("passion"))
```

````markdown
```python
def basculer(mode: str) -> str:
    """Bascule entre les deux faces du site."""
    return "pro" if mode == "passion" else "passion"

print(basculer("passion"))
```
````

> Astuce : la coloration utilise Chroma (intégré à Hugo). Le thème de couleurs se change dans `hugo.toml` via `[markup.highlight] style = 'github'`.

---

## Images

### Image Markdown standard

La syntaxe Markdown classique hérite automatiquement du rendu iTheme : bordure fine, ombre douce, légende centrée et conversion **WebP**. Le titre entre guillemets devient la légende.

![Panorama au lever du soleil](panorama.png "Image standard, convertie en WebP automatiquement")

```markdown
![Texte alternatif](panorama.png "Légende centrée")
```

### Shortcode `img` : trois styles

Le shortcode `img` donne un contrôle fin sur la largeur et le comportement.

#### Style `center` (par défaut)

{{< img src="panorama.png" alt="Panorama" caption="Style `center` : colonne de lecture, idéal pour le corps d'article" >}}

#### Style `full` (pleine largeur)

{{< img src="panorama.png" alt="Panorama large" caption="Style `full` : pleine largeur, parfait pour les paysages" style="full" >}}

#### Style `card` (compact, zoom au survol)

{{< img src="panorama.png" alt="Carte" caption="Style `card` : compact, avec un léger zoom au survol" style="card" >}}

La source de ces trois variantes (ajoutez `link="https://…"` pour rendre l'image cliquable) :

```markdown
{{</* img src="panorama.png" alt="Panorama" caption="Ma légende" */>}}
{{</* img src="panorama.png" alt="Panorama" caption="Ma légende" style="full" */>}}
{{</* img src="panorama.png" alt="Panorama" caption="Ma légende" style="card" link="https://exemple.fr" */>}}
```

| Style    | Largeur max | Usage                |
|----------|-------------|----------------------|
| `center` | 720 px      | Contenu d'article    |
| `full`   | 1960 px     | Paysages, bannières  |
| `card`   | 480 px      | Vignettes, portfolio |

---

## Galerie d'images

Le shortcode `gallery` transforme un sous-dossier du Page Bundle en grille responsive de **vignettes WebP** recadrées (600×450), cliquables vers l'image pleine résolution.

```markdown
{{</* gallery match="gallery/*" */>}}
```

Placez vos photos dans `mon-article/gallery/`, puis appelez le shortcode avec le motif voulu. Un exemple en situation est visible dans l'article [Carnet de voyage]({{< relref "/posts/galerie-photo" >}}).

---

## Diagrammes Mermaid

La bibliothèque Mermaid (~200 Ko) n'est chargée **que sur les pages qui utilisent le shortcode** — aucune page n'est alourdie inutilement.

{{< mermaid >}}
graph LR
A[Visiteur] -->|"?mode=passion"| B(Mode Passion)
A -->|"?mode=pro"| C(Mode Pro)
B --> D{localStorage}
C --> D
D -->|Mémorisé| E[Navigation fluide]
{{< /mermaid >}}

```markdown
{{</* mermaid */>}}
graph LR
A[Visiteur] -->|"?mode=passion"| B(Mode Passion)
A -->|"?mode=pro"| C(Mode Pro)
B --> D{localStorage}
C --> D
D -->|Mémorisé| E[Navigation fluide]
{{</* /mermaid */>}}
```

Un diagramme de séquence fonctionne tout aussi bien :

{{< mermaid >}}
sequenceDiagram
participant U as Utilisateur
participant T as Toggle
participant B as Body
U->>T: clic
T->>B: class="mode-pro"
B-->>U: affichage instantané
{{< /mermaid >}}

```markdown
{{</* mermaid */>}}
sequenceDiagram
participant U as Utilisateur
participant T as Toggle
participant B as Body
U->>T: clic
T->>B: class="mode-pro"
B-->>U: affichage instantané
{{</* /mermaid */>}}
```

---

## Notes de bas de page

On peut référencer une note[^1] qui apparaîtra automatiquement en bas de l'article, avec un lien de retour.

[^1]: Voici le contenu de la note de bas de page.

```markdown
On peut référencer une note[^1] dans le texte.

[^1]: Et la définir n'importe où dans l'article.
```

---

## Réactions

Si `reactions.enabled = true` dans `hugo.toml`, une barre de réactions emojis (👍 ❤️ 💡) s'affiche automatiquement en bas de chaque article — sans système de commentaires. Vous la voyez juste en dessous de cette ligne. 👇
