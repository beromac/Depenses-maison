# Dépenses de la maison

Application web installable (PWA), sans compilation, pour suivre les dépenses de la maison et des appartements, classer les factures par année, mois, poste et organisme, imprimer, et voir quel poste coûte le plus.

## Mettre en ligne sur GitHub
1. Créez un dépôt GitHub (par exemple `depenses-maison`).
2. Envoyez-y tous les fichiers de ce dossier (Add file > Upload files).
3. Settings > Pages > Source : branche `main`, dossier `/ (root)` > Save.
4. Après une minute, l'adresse `https://VOTRE-NOM.github.io/depenses-maison/` est active.

## Installer
- **PC** (Chrome ou Edge) : ouvrez l'adresse, cliquez sur l'icône « Installer » dans la barre d'adresse.
- **Android** (Chrome) : ouvrez l'adresse, menu ⋮ > « Installer l'application ».

## Bon à savoir
- Les données sont stockées sur l'appareil. Pour les retrouver sur vos autres appareils, activez la synchronisation (ci-dessous).
- Réglages > Exporter la sauvegarde donne aussi un fichier de secours manuel.
- Impression : « Imprimer » imprime la vue affichée (liste ou récapitulatif) avec les filtres choisis. Pour imprimer une facture, cliquez sur son nom puis imprimez depuis l'onglet qui s'ouvre.

## Synchronisation automatique et privée entre appareils
Le site GitHub Pages est public mais ne contient que le code, jamais vos données. Les données vont dans un second dépôt, privé, et sont chiffrées (AES-256) sur l'appareil avant l'envoi.
1. GitHub > New repository : nom `depenses-donnees`, **Private**, cochez « Add a README ».
2. GitHub > Settings > Developer settings > Personal access tokens > Fine-grained tokens > Generate new token : « Only select repositories » = `depenses-donnees`, permission **Contents : Read and write**, durée maximale. Copiez le jeton.
3. Sur chaque appareil : Réglages > Synchronisation entre appareils : dépôt (`votrenom/depenses-donnees`), jeton, et la **même phrase secrète** partout.
La synchronisation se fait ensuite toute seule (ouverture, retour sur l'appli, après chaque modification, toutes les 5 minutes).

À savoir :
- Phrase secrète perdue = données et documents illisibles, personne ne peut les récupérer.
- Le jeton expire : quand l'appli affiche « Jeton refusé ou expiré », créez-en un nouveau et réactivez la synchronisation.
- Si une dépense est modifiée sur deux appareils en même temps, la modification la plus récente l'emporte.
- Sur l'appareil lui-même, les données ne sont pas chiffrées : gardez PC et téléphone verrouillés.

## Rappels d'échéance
- Saisissez une « Date d'échéance » sur chaque facture. Tant qu'elle est « À payer », elle apparaît dans l'encadré « À régler bientôt » en haut de l'écran dès que l'échéance approche (7 jours par défaut, réglable dans Réglages > Rappels d'échéance). Elle disparaît dès qu'elle est marquée payée, y compris depuis un autre appareil synchronisé.
- Réglages > « Autoriser les notifications » : une notification par jour est affichée à l'ouverture de l'appli. Sur Chrome, l'appli installée peut aussi vérifier en arrière-plan, mais le navigateur décide si et quand : ce n'est pas garanti.
- Pour un rappel garanti même appli fermée, utilisez « Rappel calendrier » sur une facture (ou « Exporter les échéances au calendrier » dans Réglages) : le fichier .ics ajoute l'échéance à votre agenda avec une alerte à J-7 (ou le délai choisi) et à J-1. L'agenda ne sait pas si la facture a été payée ensuite : supprimez l'événement dans ce cas.

## Menus déroulants (titre, organisme)
Dans le formulaire, « Titre de la dépense » et « Organisme » sont des menus déroulants. Choisissez « Ajouter un nouveau… » pour saisir une valeur absente : elle est ajoutée au menu pour la prochaine fois. Les listes se gèrent aussi dans Réglages.

## Dépannage de la synchronisation
- « Déchiffrement impossible » : la phrase secrète de cet appareil ne correspond pas à celle qui a chiffré le dépôt. Réglages > Désactiver sur cet appareil, puis réactivez avec la phrase d'origine. Si l'appli répond « phrase secrète incorrecte », c'est bien la phrase qui diffère.
- Si la phrase est la bonne mais que l'erreur persiste, le dépôt contient des données chiffrées avec une autre clé (dépôt recréé, ou deux appareils initialisés séparément). Désactivez d'abord la synchronisation sur TOUS les appareils (un appareil resté actif réécrit des données avec l'ancienne clé), exportez une sauvegarde (Réglages), supprimez le dépôt privé sur GitHub (Settings > Delete this repository), recréez-le (privé, avec README), puis réactivez la synchronisation sur l'appareil qui a les bonnes données, ensuite sur les autres.
- « GitHub 403 / 404 » : jeton sans permission Contents en lecture et écriture, ou nom de dépôt incorrect.
- « GitHub 401 » : jeton expiré, créez-en un nouveau.

## Dépenses courantes
Les postes Alimentation, Carburant, Transport, Santé et pharmacie, Vêtements, Loisirs, Restaurants, Enfants et scolarité, Animaux, ainsi que le bien « Général (hors logement) » et des titres et organismes courants (courses, station-service, supermarché…) sont ajoutés automatiquement à la première ouverture de cette version. Modifiez ou retirez-les dans Réglages.

## Photos en PDF, graphiques, logo
- « Prendre une photo » (ou « Choisir un fichier ou une photo ») ouvre un écran de recadrage : faites glisser les coins orange pour ne garder que le document, puis « Recadrer et enregistrer ». La photo est enregistrée en PDF. « Pivoter » tourne la photo, « Photo entière » garde tout. Les PDF choisis tels quels ne sont pas modifiés.
- Le récapitulatif affiche des graphiques en couronne avec légende (couleurs, montants, pourcentages) pour les postes, biens, organismes et modes de paiement ; les mois restent en barres.
- Logo orange vif. Pour voir la nouvelle icône, désinstallez puis réinstallez l'appli sur chaque appareil.
