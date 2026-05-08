ol.proj.proj4.register(proj4);
//ol.proj.get("EPSG:32736").setExtent([732269.067703, 8248513.408282, 734330.006672, 8249481.425071]);
var wms_layers = [];


        var lyr_OpenTopoMap_0 = new ol.layer.Tile({
            'title': 'OpenTopoMap',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '<a href="https://www.openstreetmap.org/copyright">Kartendaten: © OpenStreetMap-Mitwirkende, SRTM | Kartendarstellung: © OpenTopoMap (CC-BY-SA)</a>',
                url: 'https://a.tile.opentopomap.org/{z}/{x}/{y}.png'
            })
        });
var format_parkingzone1_1 = new ol.format.GeoJSON();
var features_parkingzone1_1 = format_parkingzone1_1.readFeatures(json_parkingzone1_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:32736'});
var jsonSource_parkingzone1_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_parkingzone1_1.addFeatures(features_parkingzone1_1);
var lyr_parkingzone1_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_parkingzone1_1, 
                style: style_parkingzone1_1,
                popuplayertitle: 'parking zone 1',
                interactive: true,
                title: '<img src="styles/legend/parkingzone1_1.png" /> parking zone 1'
            });
var format_Parkingzone2_2 = new ol.format.GeoJSON();
var features_Parkingzone2_2 = format_Parkingzone2_2.readFeatures(json_Parkingzone2_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:32736'});
var jsonSource_Parkingzone2_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Parkingzone2_2.addFeatures(features_Parkingzone2_2);
var lyr_Parkingzone2_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Parkingzone2_2, 
                style: style_Parkingzone2_2,
                popuplayertitle: 'Parking zone 2',
                interactive: true,
                title: '<img src="styles/legend/Parkingzone2_2.png" /> Parking zone 2'
            });
var format_SNIEParkingzone3_3 = new ol.format.GeoJSON();
var features_SNIEParkingzone3_3 = format_SNIEParkingzone3_3.readFeatures(json_SNIEParkingzone3_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:32736'});
var jsonSource_SNIEParkingzone3_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_SNIEParkingzone3_3.addFeatures(features_SNIEParkingzone3_3);
var lyr_SNIEParkingzone3_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_SNIEParkingzone3_3, 
                style: style_SNIEParkingzone3_3,
                popuplayertitle: 'SNIE Parking zone 3',
                interactive: true,
                title: '<img src="styles/legend/SNIEParkingzone3_3.png" /> SNIE Parking zone 3'
            });
var format_CuMainRoads_4 = new ol.format.GeoJSON();
var features_CuMainRoads_4 = format_CuMainRoads_4.readFeatures(json_CuMainRoads_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:32736'});
var jsonSource_CuMainRoads_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_CuMainRoads_4.addFeatures(features_CuMainRoads_4);
var lyr_CuMainRoads_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_CuMainRoads_4, 
                style: style_CuMainRoads_4,
                popuplayertitle: 'Cu Main Roads ',
                interactive: true,
                title: '<img src="styles/legend/CuMainRoads_4.png" /> Cu Main Roads '
            });
var format_ParkingZone4_5 = new ol.format.GeoJSON();
var features_ParkingZone4_5 = format_ParkingZone4_5.readFeatures(json_ParkingZone4_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:32736'});
var jsonSource_ParkingZone4_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_ParkingZone4_5.addFeatures(features_ParkingZone4_5);
var lyr_ParkingZone4_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_ParkingZone4_5, 
                style: style_ParkingZone4_5,
                popuplayertitle: 'Parking Zone 4',
                interactive: true,
                title: '<img src="styles/legend/ParkingZone4_5.png" /> Parking Zone 4'
            });
var format_ParkingZone5_6 = new ol.format.GeoJSON();
var features_ParkingZone5_6 = format_ParkingZone5_6.readFeatures(json_ParkingZone5_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:32736'});
var jsonSource_ParkingZone5_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_ParkingZone5_6.addFeatures(features_ParkingZone5_6);
var lyr_ParkingZone5_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_ParkingZone5_6, 
                style: style_ParkingZone5_6,
                popuplayertitle: 'Parking Zone 5',
                interactive: true,
                title: '<img src="styles/legend/ParkingZone5_6.png" /> Parking Zone 5'
            });
var format_cafeteriaHallParkingZone6_7 = new ol.format.GeoJSON();
var features_cafeteriaHallParkingZone6_7 = format_cafeteriaHallParkingZone6_7.readFeatures(json_cafeteriaHallParkingZone6_7, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:32736'});
var jsonSource_cafeteriaHallParkingZone6_7 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_cafeteriaHallParkingZone6_7.addFeatures(features_cafeteriaHallParkingZone6_7);
var lyr_cafeteriaHallParkingZone6_7 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_cafeteriaHallParkingZone6_7, 
                style: style_cafeteriaHallParkingZone6_7,
                popuplayertitle: 'cafeteria Hall Parking Zone 6',
                interactive: true,
                title: '<img src="styles/legend/cafeteriaHallParkingZone6_7.png" /> cafeteria Hall Parking Zone 6'
            });

lyr_OpenTopoMap_0.setVisible(true);lyr_parkingzone1_1.setVisible(true);lyr_Parkingzone2_2.setVisible(true);lyr_SNIEParkingzone3_3.setVisible(true);lyr_CuMainRoads_4.setVisible(true);lyr_ParkingZone4_5.setVisible(true);lyr_ParkingZone5_6.setVisible(true);lyr_cafeteriaHallParkingZone6_7.setVisible(true);
var layersList = [lyr_OpenTopoMap_0,lyr_parkingzone1_1,lyr_Parkingzone2_2,lyr_SNIEParkingzone3_3,lyr_CuMainRoads_4,lyr_ParkingZone4_5,lyr_ParkingZone5_6,lyr_cafeteriaHallParkingZone6_7];
lyr_parkingzone1_1.set('fieldAliases', {'id': 'id', 'parking': 'parking', });
lyr_Parkingzone2_2.set('fieldAliases', {'id': 'id', 'Parking': 'Parking', });
lyr_SNIEParkingzone3_3.set('fieldAliases', {'id': 'id', 'Parking zo': 'Parking zo', });
lyr_CuMainRoads_4.set('fieldAliases', {'id': 'id', 'Cu Roads': 'Cu Roads', });
lyr_ParkingZone4_5.set('fieldAliases', {'id': 'id', 'parking zo': 'parking zo', });
lyr_ParkingZone5_6.set('fieldAliases', {'id': 'id', 'Parking zo': 'Parking zo', });
lyr_cafeteriaHallParkingZone6_7.set('fieldAliases', {'id': 'id', 'Parking zo': 'Parking zo', });
lyr_parkingzone1_1.set('fieldImages', {'id': 'TextEdit', 'parking': 'TextEdit', });
lyr_Parkingzone2_2.set('fieldImages', {'id': 'TextEdit', 'Parking': 'TextEdit', });
lyr_SNIEParkingzone3_3.set('fieldImages', {'id': 'TextEdit', 'Parking zo': 'TextEdit', });
lyr_CuMainRoads_4.set('fieldImages', {'id': 'TextEdit', 'Cu Roads': 'TextEdit', });
lyr_ParkingZone4_5.set('fieldImages', {'id': 'TextEdit', 'parking zo': 'TextEdit', });
lyr_ParkingZone5_6.set('fieldImages', {'id': 'TextEdit', 'Parking zo': 'TextEdit', });
lyr_cafeteriaHallParkingZone6_7.set('fieldImages', {'id': 'TextEdit', 'Parking zo': 'TextEdit', });
lyr_parkingzone1_1.set('fieldLabels', {'id': 'no label', 'parking': 'no label', });
lyr_Parkingzone2_2.set('fieldLabels', {'id': 'no label', 'Parking': 'no label', });
lyr_SNIEParkingzone3_3.set('fieldLabels', {'id': 'no label', 'Parking zo': 'no label', });
lyr_CuMainRoads_4.set('fieldLabels', {'id': 'inline label - always visible', 'Cu Roads': 'inline label - always visible', });
lyr_ParkingZone4_5.set('fieldLabels', {'id': 'inline label - always visible', 'parking zo': 'inline label - always visible', });
lyr_ParkingZone5_6.set('fieldLabels', {'id': 'inline label - always visible', 'Parking zo': 'inline label - always visible', });
lyr_cafeteriaHallParkingZone6_7.set('fieldLabels', {'id': 'inline label - always visible', 'Parking zo': 'inline label - always visible', });
lyr_cafeteriaHallParkingZone6_7.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});