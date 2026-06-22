
      maptilersdk.config.apiKey = 'vWvFk5XIkQLnEJkQLFH7';
      const map = new maptilersdk.Map({
        container: 'map', // container's id or the HTML element to render the map
        style: "outdoor-v4",
        center : coordinates,
        zoom : 10
      });

      new maptilersdk.Marker({ color: "red" })
    .setLngLat(coordinates)
    .setPopup(
        new maptilersdk.Popup({ offset: 25 })
            .setHTML(
                `<h6>${listingData.title}</h6>
                 <p>${listingData.location}</p>`
            )
    )
    .addTo(map);