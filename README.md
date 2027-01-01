# Widgets iPhone

![Le petit crieur](personnages/crieur.svg)

| Dossier | Contenu |
|---|---|
| [`widgets/petit-crieur`](widgets/petit-crieur) | L'actualité de l'IA, racontée par un petit crieur de journaux |
| [`widgets/ma-journee`](widgets/ma-journee) | La date, la météo et les mails à traiter |
| [`widgets/stella-radio`](widgets/stella-radio) | Une playlist Spotify à portée de doigt |
| [`personnages`](personnages) | Les personnages animés, en SVG |
| [`index.html`](index.html) | La page relais qui ouvre un mail dans l'app Gmail |

## Dans chaque dossier de widget

- `widget.js` : le code du widget.
- `widget.json` : son nom, son idée et son rythme de mise à jour.
- `task.txt` : la consigne de la tâche du matin, s'il y en a une.
- `data.exemple.json` : un exemple de contenu, s'il en faut un.

## Règles

- Un dossier par widget, en minuscules, avec des tirets.
- Ce dépôt est public : aucun mail, aucune adresse personnelle, aucun lieu de vie. La copie de « Ma journée » montre la météo de Paris.
- `index.html` reste à la racine : les liens des widgets vers Gmail en dépendent.

## Page relais

Elle reçoit `#t=<numéro du fil>&u=<adresse>`. Ce qui suit le `#` reste dans le navigateur.
L'adresse `googlegmail://conversation/` n'est pas documentée par Google et peut cesser de marcher.
