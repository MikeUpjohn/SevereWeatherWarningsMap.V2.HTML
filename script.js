let map;
let mapStyle

document.addEventListener('DOMContentLoaded', (event) => {
    mapStyle = document.getElementById('MapboxStyle').value;
    var mapToken = document.getElementById('map').dataset.accesstoken;
    mapboxgl.accessToken = mapToken;

    createMap(32.896, -97.043, 9);
});

function createMap(latitude, longitude, zoom) {
    if (map === undefined) {
        map = new mapboxgl.Map({
            container: 'map',
            style: mapStyle,
            center: [longitude, latitude],
            zoom: zoom
        });
    }
}