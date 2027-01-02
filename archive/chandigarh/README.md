# Chandigarh

This destination is on hold. Its page used the shared `DestinationGuide` component. The guide, itinerary, card, region, call to action and hero crops are saved in `destination.js`. The Open Hand Monument image is stored alongside it.

## Restoring the destination

1. Add the guide to `src/pages/DestinationGuide.jsx` and use its region and call to action for this slug. Add the hero under `chandigarh` in `src/components/pagePhotos.js`.
2. Return the card to the Destinations page and add its slug at the end of `destinationOrder.js`. Update the order test and any featured lists that should include the city.
3. Copy the photo to `public/chandigarh-open-hand.jpg` and restore its visible attribution. The [previous card component](https://github.com/ashu52476-ux/HimalayanTrails/blob/59cb7e65f4f632ff5f744b10988c40e5080cb2d5/src/components/TravelCards.jsx) and [caption styles](https://github.com/ashu52476-ux/HimalayanTrails/blob/59cb7e65f4f632ff5f744b10988c40e5080cb2d5/src/components/TravelCards.css) contain the original markup and positioning.
4. Review the page headings, metadata and credits before publishing.

## Photo credits

- Card image, [Open Hand Monument, Chandigarh](https://commons.wikimedia.org/wiki/File:Open_Hand_Monument,_Chandigarh.jpeg) © Anamdas, [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/). Cropped to fit the card. Use alt text “Open Hand Monument against a blue sky”.
- Hero image, [Sukhna Lake on Unsplash](https://unsplash.com/photos/person-riding-on-boat-on-sea-during-daytime-wxkBG_3VE68). Restore the entry in `public/heroes/credits.txt` when reusing the hero.
