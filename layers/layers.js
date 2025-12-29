var wms_layers = [];


        var lyr_OSMStandard_0 = new ol.layer.Tile({
            'title': 'OSM Standard',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' &nbsp &middot; <a href="https://www.openstreetmap.org/copyright">© OpenStreetMap contributors, CC-BY-SA</a>',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_jalur_1 = new ol.format.GeoJSON();
var features_jalur_1 = format_jalur_1.readFeatures(json_jalur_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_jalur_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_jalur_1.addFeatures(features_jalur_1);
var lyr_jalur_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_jalur_1, 
                style: style_jalur_1,
                popuplayertitle: 'jalur',
                interactive: false,
                title: '<img src="styles/legend/jalur_1.png" /> jalur'
            });
var format_point_2 = new ol.format.GeoJSON();
var features_point_2 = format_point_2.readFeatures(json_point_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_point_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_point_2.addFeatures(features_point_2);
var lyr_point_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_point_2, 
                style: style_point_2,
                popuplayertitle: 'point',
                interactive: true,
                title: '<img src="styles/legend/point_2.png" /> point'
            });

lyr_OSMStandard_0.setVisible(true);lyr_jalur_1.setVisible(true);lyr_point_2.setVisible(true);
var layersList = [lyr_OSMStandard_0,lyr_jalur_1,lyr_point_2];
lyr_jalur_1.set('fieldAliases', {'Name': 'Name', 'descriptio': 'descriptio', 'timestamp': 'timestamp', 'begin': 'begin', 'end': 'end', 'altitudeMo': 'altitudeMo', 'tessellate': 'tessellate', 'extrude': 'extrude', 'visibility': 'visibility', 'drawOrder': 'drawOrder', 'icon': 'icon', });
lyr_point_2.set('fieldAliases', {'Name': 'Name', 'descriptio': 'descriptio', 'timestamp': 'timestamp', 'begin': 'begin', 'end': 'end', 'altitudeMo': 'altitudeMo', 'tessellate': 'tessellate', 'extrude': 'extrude', 'visibility': 'visibility', 'drawOrder': 'drawOrder', 'icon': 'icon', });
lyr_jalur_1.set('fieldImages', {'Name': 'TextEdit', 'descriptio': 'TextEdit', 'timestamp': 'TextEdit', 'begin': 'TextEdit', 'end': 'TextEdit', 'altitudeMo': 'TextEdit', 'tessellate': 'TextEdit', 'extrude': 'TextEdit', 'visibility': 'TextEdit', 'drawOrder': 'TextEdit', 'icon': 'TextEdit', });
lyr_point_2.set('fieldImages', {'Name': 'TextEdit', 'descriptio': 'TextEdit', 'timestamp': 'TextEdit', 'begin': 'TextEdit', 'end': 'TextEdit', 'altitudeMo': 'TextEdit', 'tessellate': 'TextEdit', 'extrude': 'TextEdit', 'visibility': 'TextEdit', 'drawOrder': 'TextEdit', 'icon': 'TextEdit', });
lyr_jalur_1.set('fieldLabels', {'Name': 'no label', 'descriptio': 'no label', 'timestamp': 'no label', 'begin': 'no label', 'end': 'no label', 'altitudeMo': 'no label', 'tessellate': 'no label', 'extrude': 'no label', 'visibility': 'no label', 'drawOrder': 'no label', 'icon': 'no label', });
lyr_point_2.set('fieldLabels', {'Name': 'no label', 'descriptio': 'no label', 'timestamp': 'no label', 'begin': 'no label', 'end': 'no label', 'altitudeMo': 'no label', 'tessellate': 'no label', 'extrude': 'no label', 'visibility': 'no label', 'drawOrder': 'no label', 'icon': 'no label', });
lyr_point_2.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});