---
title: "API Recettes"
date: 2025-11-20
description: "API REST de recettes de cuisine avec recherche par ingrédients."
techs: ["Go", "PostgreSQL", "Docker"]
cover: "cover.jpg"
repo: "https://github.com/"
---

## Le projet

API REST performante permettant de rechercher des recettes par ingrédients disponibles, avec scoring de pertinence.

## Points techniques

- Recherche full-text PostgreSQL avec index GIN
- Conteneurisée avec Docker, déployée en CI/CD
- 95 % de couverture de tests
