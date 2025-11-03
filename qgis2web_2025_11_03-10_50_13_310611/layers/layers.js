var wms_layers = [];


        var lyr_GoogleSatellite_0 = new ol.layer.Tile({
            'title': 'Google Satellite',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '&nbsp;&middot; <a href="https://www.google.at/permissions/geoguidelines/attr-guide.html">Map data ©2015 Google</a>',
                url: 'https://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={z}'
            })
        });
var format_ReteNatura2000_1 = new ol.format.GeoJSON();
var features_ReteNatura2000_1 = format_ReteNatura2000_1.readFeatures(json_ReteNatura2000_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_ReteNatura2000_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_ReteNatura2000_1.addFeatures(features_ReteNatura2000_1);
var lyr_ReteNatura2000_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_ReteNatura2000_1, 
                style: style_ReteNatura2000_1,
                popuplayertitle: 'Rete Natura 2000',
                interactive: true,
                title: '<img src="styles/legend/ReteNatura2000_1.png" /> Rete Natura 2000'
            });
var format_AeroportoEnricoComani_2 = new ol.format.GeoJSON();
var features_AeroportoEnricoComani_2 = format_AeroportoEnricoComani_2.readFeatures(json_AeroportoEnricoComani_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_AeroportoEnricoComani_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_AeroportoEnricoComani_2.addFeatures(features_AeroportoEnricoComani_2);
var lyr_AeroportoEnricoComani_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_AeroportoEnricoComani_2, 
                style: style_AeroportoEnricoComani_2,
                popuplayertitle: 'Aeroporto Enrico Comani',
                interactive: true,
                title: '<img src="styles/legend/AeroportoEnricoComani_2.png" /> Aeroporto Enrico Comani'
            });
var format_MonumentoNaturaleMonticchio_3 = new ol.format.GeoJSON();
var features_MonumentoNaturaleMonticchio_3 = format_MonumentoNaturaleMonticchio_3.readFeatures(json_MonumentoNaturaleMonticchio_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_MonumentoNaturaleMonticchio_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_MonumentoNaturaleMonticchio_3.addFeatures(features_MonumentoNaturaleMonticchio_3);
var lyr_MonumentoNaturaleMonticchio_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_MonumentoNaturaleMonticchio_3, 
                style: style_MonumentoNaturaleMonticchio_3,
                popuplayertitle: 'Monumento Naturale Monticchio',
                interactive: true,
                title: '<img src="styles/legend/MonumentoNaturaleMonticchio_3.png" /> Monumento Naturale Monticchio'
            });
var format_AnticaNorba_4 = new ol.format.GeoJSON();
var features_AnticaNorba_4 = format_AnticaNorba_4.readFeatures(json_AnticaNorba_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_AnticaNorba_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_AnticaNorba_4.addFeatures(features_AnticaNorba_4);
var lyr_AnticaNorba_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_AnticaNorba_4, 
                style: style_AnticaNorba_4,
                popuplayertitle: 'Antica Norba',
                interactive: true,
                title: '<img src="styles/legend/AnticaNorba_4.png" /> Antica Norba'
            });
var format_AbbaziadiValviscioloeMuraCiclopicheMonteCarbolino_5 = new ol.format.GeoJSON();
var features_AbbaziadiValviscioloeMuraCiclopicheMonteCarbolino_5 = format_AbbaziadiValviscioloeMuraCiclopicheMonteCarbolino_5.readFeatures(json_AbbaziadiValviscioloeMuraCiclopicheMonteCarbolino_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_AbbaziadiValviscioloeMuraCiclopicheMonteCarbolino_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_AbbaziadiValviscioloeMuraCiclopicheMonteCarbolino_5.addFeatures(features_AbbaziadiValviscioloeMuraCiclopicheMonteCarbolino_5);
var lyr_AbbaziadiValviscioloeMuraCiclopicheMonteCarbolino_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_AbbaziadiValviscioloeMuraCiclopicheMonteCarbolino_5, 
                style: style_AbbaziadiValviscioloeMuraCiclopicheMonteCarbolino_5,
                popuplayertitle: 'Abbazia di Valvisciolo e Mura Ciclopiche Monte Carbolino',
                interactive: true,
                title: '<img src="styles/legend/AbbaziadiValviscioloeMuraCiclopicheMonteCarbolino_5.png" /> Abbazia di Valvisciolo e Mura Ciclopiche Monte Carbolino'
            });
var format_PoloscientificodiSapienza_6 = new ol.format.GeoJSON();
var features_PoloscientificodiSapienza_6 = format_PoloscientificodiSapienza_6.readFeatures(json_PoloscientificodiSapienza_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_PoloscientificodiSapienza_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PoloscientificodiSapienza_6.addFeatures(features_PoloscientificodiSapienza_6);
var lyr_PoloscientificodiSapienza_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PoloscientificodiSapienza_6, 
                style: style_PoloscientificodiSapienza_6,
                popuplayertitle: 'Polo scientifico di Sapienza',
                interactive: true,
                title: '<img src="styles/legend/PoloscientificodiSapienza_6.png" /> Polo scientifico di Sapienza'
            });
var format_Areerecuperoedificirurali_7 = new ol.format.GeoJSON();
var features_Areerecuperoedificirurali_7 = format_Areerecuperoedificirurali_7.readFeatures(json_Areerecuperoedificirurali_7, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Areerecuperoedificirurali_7 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Areerecuperoedificirurali_7.addFeatures(features_Areerecuperoedificirurali_7);
var lyr_Areerecuperoedificirurali_7 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Areerecuperoedificirurali_7, 
                style: style_Areerecuperoedificirurali_7,
                popuplayertitle: 'Aree recupero edifici rurali',
                interactive: true,
                title: '<img src="styles/legend/Areerecuperoedificirurali_7.png" /> Aree recupero edifici rurali'
            });
var format_Viabilit_8 = new ol.format.GeoJSON();
var features_Viabilit_8 = format_Viabilit_8.readFeatures(json_Viabilit_8, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Viabilit_8 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Viabilit_8.addFeatures(features_Viabilit_8);
var lyr_Viabilit_8 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Viabilit_8, 
                style: style_Viabilit_8,
                popuplayertitle: 'Viabilità',
                interactive: true,
    title: 'Viabilità<br />\
    <img src="styles/legend/Viabilit_8_0.png" /> autostrada<br />\
    <img src="styles/legend/Viabilit_8_1.png" /> strada extraurbana principale<br />\
    <img src="styles/legend/Viabilit_8_2.png" /> strada extraurbana secondaria<br />\
    <img src="styles/legend/Viabilit_8_3.png" /> strada locale<br />\
    <img src="styles/legend/Viabilit_8_4.png" /> strada urbana di quartiere<br />\
    <img src="styles/legend/Viabilit_8_5.png" /> <br />' });
var format_ViaFrancigena_9 = new ol.format.GeoJSON();
var features_ViaFrancigena_9 = format_ViaFrancigena_9.readFeatures(json_ViaFrancigena_9, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_ViaFrancigena_9 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_ViaFrancigena_9.addFeatures(features_ViaFrancigena_9);
var lyr_ViaFrancigena_9 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_ViaFrancigena_9, 
                style: style_ViaFrancigena_9,
                popuplayertitle: 'Via Francigena',
                interactive: true,
                title: '<img src="styles/legend/ViaFrancigena_9.png" /> Via Francigena'
            });
var format_Collegamentosuferro_10 = new ol.format.GeoJSON();
var features_Collegamentosuferro_10 = format_Collegamentosuferro_10.readFeatures(json_Collegamentosuferro_10, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Collegamentosuferro_10 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Collegamentosuferro_10.addFeatures(features_Collegamentosuferro_10);
var lyr_Collegamentosuferro_10 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Collegamentosuferro_10, 
                style: style_Collegamentosuferro_10,
                popuplayertitle: 'Collegamento su ferro',
                interactive: true,
                title: '<img src="styles/legend/Collegamentosuferro_10.png" /> Collegamento su ferro'
            });
var format_Boschetti_11 = new ol.format.GeoJSON();
var features_Boschetti_11 = format_Boschetti_11.readFeatures(json_Boschetti_11, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Boschetti_11 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Boschetti_11.addFeatures(features_Boschetti_11);
var lyr_Boschetti_11 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Boschetti_11, 
                style: style_Boschetti_11,
                popuplayertitle: 'Boschetti',
                interactive: true,
                title: '<img src="styles/legend/Boschetti_11.png" /> Boschetti'
            });
var format_Laghettiebacinidilaminazione_12 = new ol.format.GeoJSON();
var features_Laghettiebacinidilaminazione_12 = format_Laghettiebacinidilaminazione_12.readFeatures(json_Laghettiebacinidilaminazione_12, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Laghettiebacinidilaminazione_12 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Laghettiebacinidilaminazione_12.addFeatures(features_Laghettiebacinidilaminazione_12);
var lyr_Laghettiebacinidilaminazione_12 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Laghettiebacinidilaminazione_12, 
                style: style_Laghettiebacinidilaminazione_12,
                popuplayertitle: 'Laghetti e bacini di laminazione',
                interactive: true,
                title: '<img src="styles/legend/Laghettiebacinidilaminazione_12.png" /> Laghetti e bacini di laminazione'
            });
var format_Siepifilarialberaturetotali_13 = new ol.format.GeoJSON();
var features_Siepifilarialberaturetotali_13 = format_Siepifilarialberaturetotali_13.readFeatures(json_Siepifilarialberaturetotali_13, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Siepifilarialberaturetotali_13 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Siepifilarialberaturetotali_13.addFeatures(features_Siepifilarialberaturetotali_13);
var lyr_Siepifilarialberaturetotali_13 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Siepifilarialberaturetotali_13, 
                style: style_Siepifilarialberaturetotali_13,
                popuplayertitle: 'Siepi filari alberature totali',
                interactive: true,
                title: '<img src="styles/legend/Siepifilarialberaturetotali_13.png" /> Siepi filari alberature totali'
            });
var format_Pisteecorsieciclabili_14 = new ol.format.GeoJSON();
var features_Pisteecorsieciclabili_14 = format_Pisteecorsieciclabili_14.readFeatures(json_Pisteecorsieciclabili_14, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Pisteecorsieciclabili_14 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Pisteecorsieciclabili_14.addFeatures(features_Pisteecorsieciclabili_14);
var lyr_Pisteecorsieciclabili_14 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Pisteecorsieciclabili_14, 
                style: style_Pisteecorsieciclabili_14,
                popuplayertitle: 'Piste e corsie ciclabili',
                interactive: true,
                title: '<img src="styles/legend/Pisteecorsieciclabili_14.png" /> Piste e corsie ciclabili'
            });
var format_Corsidacquaincisioneminore_15 = new ol.format.GeoJSON();
var features_Corsidacquaincisioneminore_15 = format_Corsidacquaincisioneminore_15.readFeatures(json_Corsidacquaincisioneminore_15, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Corsidacquaincisioneminore_15 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Corsidacquaincisioneminore_15.addFeatures(features_Corsidacquaincisioneminore_15);
var lyr_Corsidacquaincisioneminore_15 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Corsidacquaincisioneminore_15, 
                style: style_Corsidacquaincisioneminore_15,
                popuplayertitle: 'Corsi d\'acqua incisione minore',
                interactive: true,
                title: '<img src="styles/legend/Corsidacquaincisioneminore_15.png" /> Corsi d\'acqua incisione minore'
            });
var format_Corsidacquasecondari_16 = new ol.format.GeoJSON();
var features_Corsidacquasecondari_16 = format_Corsidacquasecondari_16.readFeatures(json_Corsidacquasecondari_16, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Corsidacquasecondari_16 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Corsidacquasecondari_16.addFeatures(features_Corsidacquasecondari_16);
var lyr_Corsidacquasecondari_16 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Corsidacquasecondari_16, 
                style: style_Corsidacquasecondari_16,
                popuplayertitle: 'Corsi d\'acqua secondari',
                interactive: true,
                title: '<img src="styles/legend/Corsidacquasecondari_16.png" /> Corsi d\'acqua secondari'
            });
var format_Corsidacquaprincipali_17 = new ol.format.GeoJSON();
var features_Corsidacquaprincipali_17 = format_Corsidacquaprincipali_17.readFeatures(json_Corsidacquaprincipali_17, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Corsidacquaprincipali_17 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Corsidacquaprincipali_17.addFeatures(features_Corsidacquaprincipali_17);
var lyr_Corsidacquaprincipali_17 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Corsidacquaprincipali_17, 
                style: style_Corsidacquaprincipali_17,
                popuplayertitle: 'Corsi d\'acqua principali',
                interactive: true,
                title: '<img src="styles/legend/Corsidacquaprincipali_17.png" /> Corsi d\'acqua principali'
            });
var format_Puntiparco_18 = new ol.format.GeoJSON();
var features_Puntiparco_18 = format_Puntiparco_18.readFeatures(json_Puntiparco_18, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Puntiparco_18 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Puntiparco_18.addFeatures(features_Puntiparco_18);
var lyr_Puntiparco_18 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Puntiparco_18, 
                style: style_Puntiparco_18,
                popuplayertitle: 'Punti parco',
                interactive: true,
    title: 'Punti parco<br />\
    <img src="styles/legend/Puntiparco_18_0.png" /> <br />\
    <img src="styles/legend/Puntiparco_18_1.png" /> Punti parco agricoli e produttivi<br />\
    <img src="styles/legend/Puntiparco_18_2.png" /> Punti parco culturali e storici<br />\
    <img src="styles/legend/Puntiparco_18_3.png" /> Punti parco di accesso e mobilità lenta<br />\
    <img src="styles/legend/Puntiparco_18_4.png" /> Punti parco naturalistici<br />' });
var format_GiardinodiNinfaeParcodiPantanello_19 = new ol.format.GeoJSON();
var features_GiardinodiNinfaeParcodiPantanello_19 = format_GiardinodiNinfaeParcodiPantanello_19.readFeatures(json_GiardinodiNinfaeParcodiPantanello_19, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_GiardinodiNinfaeParcodiPantanello_19 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_GiardinodiNinfaeParcodiPantanello_19.addFeatures(features_GiardinodiNinfaeParcodiPantanello_19);
var lyr_GiardinodiNinfaeParcodiPantanello_19 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_GiardinodiNinfaeParcodiPantanello_19, 
                style: style_GiardinodiNinfaeParcodiPantanello_19,
                popuplayertitle: 'Giardino di Ninfa e Parco di Pantanello',
                interactive: true,
                title: '<img src="styles/legend/GiardinodiNinfaeParcodiPantanello_19.png" /> Giardino di Ninfa e Parco di Pantanello'
            });
var format_Puntimonitoraggiofauna_20 = new ol.format.GeoJSON();
var features_Puntimonitoraggiofauna_20 = format_Puntimonitoraggiofauna_20.readFeatures(json_Puntimonitoraggiofauna_20, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Puntimonitoraggiofauna_20 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Puntimonitoraggiofauna_20.addFeatures(features_Puntimonitoraggiofauna_20);
var lyr_Puntimonitoraggiofauna_20 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Puntimonitoraggiofauna_20, 
                style: style_Puntimonitoraggiofauna_20,
                popuplayertitle: 'Punti monitoraggio fauna',
                interactive: true,
                title: '<img src="styles/legend/Puntimonitoraggiofauna_20.png" /> Punti monitoraggio fauna'
            });
var format_Puntimonitoraggiorischioidrogeologico_21 = new ol.format.GeoJSON();
var features_Puntimonitoraggiorischioidrogeologico_21 = format_Puntimonitoraggiorischioidrogeologico_21.readFeatures(json_Puntimonitoraggiorischioidrogeologico_21, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Puntimonitoraggiorischioidrogeologico_21 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Puntimonitoraggiorischioidrogeologico_21.addFeatures(features_Puntimonitoraggiorischioidrogeologico_21);
var lyr_Puntimonitoraggiorischioidrogeologico_21 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Puntimonitoraggiorischioidrogeologico_21, 
                style: style_Puntimonitoraggiorischioidrogeologico_21,
                popuplayertitle: 'Punti monitoraggio rischio idrogeologico',
                interactive: true,
                title: '<img src="styles/legend/Puntimonitoraggiorischioidrogeologico_21.png" /> Punti monitoraggio rischio idrogeologico'
            });
var format_CoverageObservationPoints_22 = new ol.format.GeoJSON();
var features_CoverageObservationPoints_22 = format_CoverageObservationPoints_22.readFeatures(json_CoverageObservationPoints_22, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_CoverageObservationPoints_22 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_CoverageObservationPoints_22.addFeatures(features_CoverageObservationPoints_22);
var lyr_CoverageObservationPoints_22 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_CoverageObservationPoints_22, 
                style: style_CoverageObservationPoints_22,
                popuplayertitle: 'Coverage Observation Points',
                interactive: true,
                title: '<img src="styles/legend/CoverageObservationPoints_22.png" /> Coverage Observation Points'
            });
var format_QualityObservationPoints_23 = new ol.format.GeoJSON();
var features_QualityObservationPoints_23 = format_QualityObservationPoints_23.readFeatures(json_QualityObservationPoints_23, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_QualityObservationPoints_23 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_QualityObservationPoints_23.addFeatures(features_QualityObservationPoints_23);
var lyr_QualityObservationPoints_23 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_QualityObservationPoints_23, 
                style: style_QualityObservationPoints_23,
                popuplayertitle: 'Quality Observation Points',
                interactive: true,
                title: '<img src="styles/legend/QualityObservationPoints_23.png" /> Quality Observation Points'
            });
var format_WeatherObservationPoints_24 = new ol.format.GeoJSON();
var features_WeatherObservationPoints_24 = format_WeatherObservationPoints_24.readFeatures(json_WeatherObservationPoints_24, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_WeatherObservationPoints_24 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_WeatherObservationPoints_24.addFeatures(features_WeatherObservationPoints_24);
var lyr_WeatherObservationPoints_24 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_WeatherObservationPoints_24, 
                style: style_WeatherObservationPoints_24,
                popuplayertitle: 'Weather Observation Points',
                interactive: true,
                title: '<img src="styles/legend/WeatherObservationPoints_24.png" /> Weather Observation Points'
            });
var format_AreaParcoAgricolo_25 = new ol.format.GeoJSON();
var features_AreaParcoAgricolo_25 = format_AreaParcoAgricolo_25.readFeatures(json_AreaParcoAgricolo_25, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_AreaParcoAgricolo_25 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_AreaParcoAgricolo_25.addFeatures(features_AreaParcoAgricolo_25);
var lyr_AreaParcoAgricolo_25 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_AreaParcoAgricolo_25, 
                style: style_AreaParcoAgricolo_25,
                popuplayertitle: 'Area Parco Agricolo',
                interactive: true,
                title: '<img src="styles/legend/AreaParcoAgricolo_25.png" /> Area Parco Agricolo'
            });
var group_Reticoloidrografico = new ol.layer.Group({
                                layers: [lyr_Corsidacquaincisioneminore_15,lyr_Corsidacquasecondari_16,lyr_Corsidacquaprincipali_17,],
                                fold: 'open',
                                title: 'Reticolo idrografico'});
var group_Usodelsuolo = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: 'Uso del suolo'});

lyr_GoogleSatellite_0.setVisible(true);lyr_ReteNatura2000_1.setVisible(true);lyr_AeroportoEnricoComani_2.setVisible(true);lyr_MonumentoNaturaleMonticchio_3.setVisible(true);lyr_AnticaNorba_4.setVisible(true);lyr_AbbaziadiValviscioloeMuraCiclopicheMonteCarbolino_5.setVisible(true);lyr_PoloscientificodiSapienza_6.setVisible(true);lyr_Areerecuperoedificirurali_7.setVisible(true);lyr_Viabilit_8.setVisible(true);lyr_ViaFrancigena_9.setVisible(true);lyr_Collegamentosuferro_10.setVisible(true);lyr_Boschetti_11.setVisible(true);lyr_Laghettiebacinidilaminazione_12.setVisible(true);lyr_Siepifilarialberaturetotali_13.setVisible(true);lyr_Pisteecorsieciclabili_14.setVisible(true);lyr_Corsidacquaincisioneminore_15.setVisible(true);lyr_Corsidacquasecondari_16.setVisible(true);lyr_Corsidacquaprincipali_17.setVisible(true);lyr_Puntiparco_18.setVisible(true);lyr_GiardinodiNinfaeParcodiPantanello_19.setVisible(true);lyr_Puntimonitoraggiofauna_20.setVisible(true);lyr_Puntimonitoraggiorischioidrogeologico_21.setVisible(true);lyr_CoverageObservationPoints_22.setVisible(true);lyr_QualityObservationPoints_23.setVisible(true);lyr_WeatherObservationPoints_24.setVisible(true);lyr_AreaParcoAgricolo_25.setVisible(true);
var layersList = [lyr_GoogleSatellite_0,lyr_ReteNatura2000_1,lyr_AeroportoEnricoComani_2,lyr_MonumentoNaturaleMonticchio_3,lyr_AnticaNorba_4,lyr_AbbaziadiValviscioloeMuraCiclopicheMonteCarbolino_5,lyr_PoloscientificodiSapienza_6,lyr_Areerecuperoedificirurali_7,lyr_Viabilit_8,lyr_ViaFrancigena_9,lyr_Collegamentosuferro_10,lyr_Boschetti_11,lyr_Laghettiebacinidilaminazione_12,lyr_Siepifilarialberaturetotali_13,lyr_Pisteecorsieciclabili_14,group_Reticoloidrografico,lyr_Puntiparco_18,lyr_GiardinodiNinfaeParcodiPantanello_19,lyr_Puntimonitoraggiofauna_20,lyr_Puntimonitoraggiorischioidrogeologico_21,lyr_CoverageObservationPoints_22,lyr_QualityObservationPoints_23,lyr_WeatherObservationPoints_24,lyr_AreaParcoAgricolo_25];
lyr_ReteNatura2000_1.set('fieldAliases', {'fid_2': 'fid_2', 'fid_1': 'fid_1', 'fid': 'fid', 'codice': 'codice', 'denominazi': 'denominazi', 'area_ha': 'area_ha', 'site_type': 'site_type', 'type': 'type', 'at_mis_con': 'at_mis_con', 'sog_gestor': 'sog_gestor', 'at_sog_ges': 'at_sog_ges', 'altri_atti': 'altri_atti', });
lyr_AeroportoEnricoComani_2.set('fieldAliases', {'id': 'id', });
lyr_MonumentoNaturaleMonticchio_3.set('fieldAliases', {'id': 'id', });
lyr_AnticaNorba_4.set('fieldAliases', {'id': 'id', });
lyr_AbbaziadiValviscioloeMuraCiclopicheMonteCarbolino_5.set('fieldAliases', {'id': 'id', });
lyr_PoloscientificodiSapienza_6.set('fieldAliases', {'id': 'id', });
lyr_Areerecuperoedificirurali_7.set('fieldAliases', {'id': 'id', });
lyr_Viabilit_8.set('fieldAliases', {'fid': 'fid', 'CLASSREF': 'CLASSREF', 'EL_STR_CF': 'EL_STR_CF', 'EL_STR_CL': 'EL_STR_CL', 'EL_STR_FON': 'EL_STR_FON', 'EL_STR_LIV': 'EL_STR_LIV', 'EL_STR_SED': 'EL_STR_SED', 'EL_STR_STA': 'EL_STR_STA', 'EL_STR_TY': 'EL_STR_TY', 'SEGMENTID': 'SEGMENTID', 'name': 'name', 'definition': 'definition', 'layer': 'layer', 'path': 'path', });
lyr_ViaFrancigena_9.set('fieldAliases', {'id': 'id', });
lyr_Collegamentosuferro_10.set('fieldAliases', {'gid': 'gid', 'objectid': 'objectid', 'mapkey': 'mapkey', 'shape_len': 'shape_len', });
lyr_Boschetti_11.set('fieldAliases', {'id': 'id', });
lyr_Laghettiebacinidilaminazione_12.set('fieldAliases', {'id': 'id', });
lyr_Siepifilarialberaturetotali_13.set('fieldAliases', {'id': 'id', });
lyr_Pisteecorsieciclabili_14.set('fieldAliases', {'id': 'id', 'nome': 'nome', });
lyr_Corsidacquaincisioneminore_15.set('fieldAliases', {'id': 'id', });
lyr_Corsidacquasecondari_16.set('fieldAliases', {'id': 'id', });
lyr_Corsidacquaprincipali_17.set('fieldAliases', {'id': 'id', });
lyr_Puntiparco_18.set('fieldAliases', {'id': 'id', 'nome': 'nome', });
lyr_GiardinodiNinfaeParcodiPantanello_19.set('fieldAliases', {'id': 'id', 'use': 'use', });
lyr_Puntimonitoraggiofauna_20.set('fieldAliases', {'id': 'id', 'n_individ': 'n_individ', 'data': 'data', 'note': 'note', });
lyr_Puntimonitoraggiorischioidrogeologico_21.set('fieldAliases', {'id': 'id', 'stazione': 'stazione', 'monitoragg': 'monitoragg', 'crit': 'crit', });
lyr_CoverageObservationPoints_22.set('fieldAliases', {'id': 'id', 'codice': 'codice', 'fonte': 'fonte', 'desc': 'desc', 'crit': 'crit', });
lyr_QualityObservationPoints_23.set('fieldAliases', {'id': 'id', 'codice': 'codice', 'tipo': 'tipo', 'desc': 'desc', 'crit': 'crit', });
lyr_WeatherObservationPoints_24.set('fieldAliases', {'id': 'id', 'codice': 'codice', 'tipo': 'tipo', 'desc': 'desc', 'crit': 'crit', });
lyr_AreaParcoAgricolo_25.set('fieldAliases', {'id': 'id', 'area_ha': 'area_ha', });
lyr_ReteNatura2000_1.set('fieldImages', {'fid_2': '', 'fid_1': '', 'fid': '', 'codice': '', 'denominazi': '', 'area_ha': '', 'site_type': '', 'type': '', 'at_mis_con': '', 'sog_gestor': '', 'at_sog_ges': '', 'altri_atti': '', });
lyr_AeroportoEnricoComani_2.set('fieldImages', {'id': 'TextEdit', });
lyr_MonumentoNaturaleMonticchio_3.set('fieldImages', {'id': 'TextEdit', });
lyr_AnticaNorba_4.set('fieldImages', {'id': 'TextEdit', });
lyr_AbbaziadiValviscioloeMuraCiclopicheMonteCarbolino_5.set('fieldImages', {'id': 'TextEdit', });
lyr_PoloscientificodiSapienza_6.set('fieldImages', {'id': 'TextEdit', });
lyr_Areerecuperoedificirurali_7.set('fieldImages', {'id': 'TextEdit', });
lyr_Viabilit_8.set('fieldImages', {'fid': 'TextEdit', 'CLASSREF': 'TextEdit', 'EL_STR_CF': 'TextEdit', 'EL_STR_CL': 'TextEdit', 'EL_STR_FON': 'TextEdit', 'EL_STR_LIV': 'TextEdit', 'EL_STR_SED': 'TextEdit', 'EL_STR_STA': 'TextEdit', 'EL_STR_TY': 'TextEdit', 'SEGMENTID': 'TextEdit', 'name': 'TextEdit', 'definition': 'TextEdit', 'layer': 'TextEdit', 'path': 'TextEdit', });
lyr_ViaFrancigena_9.set('fieldImages', {'id': '', });
lyr_Collegamentosuferro_10.set('fieldImages', {'gid': 'TextEdit', 'objectid': 'TextEdit', 'mapkey': 'TextEdit', 'shape_len': 'TextEdit', });
lyr_Boschetti_11.set('fieldImages', {'id': '', });
lyr_Laghettiebacinidilaminazione_12.set('fieldImages', {'id': '', });
lyr_Siepifilarialberaturetotali_13.set('fieldImages', {'id': '', });
lyr_Pisteecorsieciclabili_14.set('fieldImages', {'id': 'TextEdit', 'nome': 'TextEdit', });
lyr_Corsidacquaincisioneminore_15.set('fieldImages', {'id': 'TextEdit', });
lyr_Corsidacquasecondari_16.set('fieldImages', {'id': 'TextEdit', });
lyr_Corsidacquaprincipali_17.set('fieldImages', {'id': 'TextEdit', });
lyr_Puntiparco_18.set('fieldImages', {'id': 'TextEdit', 'nome': 'TextEdit', });
lyr_GiardinodiNinfaeParcodiPantanello_19.set('fieldImages', {'id': 'TextEdit', 'use': 'ExternalResource', });
lyr_Puntimonitoraggiofauna_20.set('fieldImages', {'id': '', 'n_individ': '', 'data': '', 'note': '', });
lyr_Puntimonitoraggiorischioidrogeologico_21.set('fieldImages', {'id': '', 'stazione': '', 'monitoragg': '', 'crit': '', });
lyr_CoverageObservationPoints_22.set('fieldImages', {'id': '', 'codice': '', 'fonte': '', 'desc': '', 'crit': '', });
lyr_QualityObservationPoints_23.set('fieldImages', {'id': '', 'codice': '', 'tipo': '', 'desc': '', 'crit': '', });
lyr_WeatherObservationPoints_24.set('fieldImages', {'id': '', 'codice': '', 'tipo': '', 'desc': '', 'crit': '', });
lyr_AreaParcoAgricolo_25.set('fieldImages', {'id': 'TextEdit', 'area_ha': 'TextEdit', });
lyr_ReteNatura2000_1.set('fieldLabels', {'fid_2': 'no label', 'fid_1': 'no label', 'fid': 'no label', 'codice': 'no label', 'denominazi': 'no label', 'area_ha': 'no label', 'site_type': 'no label', 'type': 'no label', 'at_mis_con': 'no label', 'sog_gestor': 'no label', 'at_sog_ges': 'no label', 'altri_atti': 'no label', });
lyr_AeroportoEnricoComani_2.set('fieldLabels', {'id': 'no label', });
lyr_MonumentoNaturaleMonticchio_3.set('fieldLabels', {'id': 'no label', });
lyr_AnticaNorba_4.set('fieldLabels', {'id': 'no label', });
lyr_AbbaziadiValviscioloeMuraCiclopicheMonteCarbolino_5.set('fieldLabels', {'id': 'no label', });
lyr_PoloscientificodiSapienza_6.set('fieldLabels', {'id': 'no label', });
lyr_Areerecuperoedificirurali_7.set('fieldLabels', {'id': 'no label', });
lyr_Viabilit_8.set('fieldLabels', {'fid': 'no label', 'CLASSREF': 'no label', 'EL_STR_CF': 'no label', 'EL_STR_CL': 'no label', 'EL_STR_FON': 'no label', 'EL_STR_LIV': 'no label', 'EL_STR_SED': 'no label', 'EL_STR_STA': 'no label', 'EL_STR_TY': 'no label', 'SEGMENTID': 'no label', 'name': 'no label', 'definition': 'no label', 'layer': 'no label', 'path': 'no label', });
lyr_ViaFrancigena_9.set('fieldLabels', {'id': 'no label', });
lyr_Collegamentosuferro_10.set('fieldLabels', {'gid': 'no label', 'objectid': 'no label', 'mapkey': 'no label', 'shape_len': 'no label', });
lyr_Boschetti_11.set('fieldLabels', {'id': 'no label', });
lyr_Laghettiebacinidilaminazione_12.set('fieldLabels', {'id': 'no label', });
lyr_Siepifilarialberaturetotali_13.set('fieldLabels', {'id': 'no label', });
lyr_Pisteecorsieciclabili_14.set('fieldLabels', {'id': 'no label', 'nome': 'no label', });
lyr_Corsidacquaincisioneminore_15.set('fieldLabels', {'id': 'no label', });
lyr_Corsidacquasecondari_16.set('fieldLabels', {'id': 'no label', });
lyr_Corsidacquaprincipali_17.set('fieldLabels', {'id': 'no label', });
lyr_Puntiparco_18.set('fieldLabels', {'id': 'no label', 'nome': 'no label', });
lyr_GiardinodiNinfaeParcodiPantanello_19.set('fieldLabels', {'id': 'no label', });
lyr_Puntimonitoraggiofauna_20.set('fieldLabels', {'id': 'no label', 'n_individ': 'no label', 'data': 'no label', 'note': 'no label', });
lyr_Puntimonitoraggiorischioidrogeologico_21.set('fieldLabels', {'id': 'no label', 'stazione': 'no label', 'monitoragg': 'no label', 'crit': 'no label', });
lyr_CoverageObservationPoints_22.set('fieldLabels', {'id': 'no label', 'codice': 'no label', 'fonte': 'no label', 'desc': 'no label', 'crit': 'no label', });
lyr_QualityObservationPoints_23.set('fieldLabels', {'id': 'no label', 'codice': 'no label', 'tipo': 'no label', 'desc': 'no label', 'crit': 'no label', });
lyr_WeatherObservationPoints_24.set('fieldLabels', {'id': 'no label', 'codice': 'no label', 'tipo': 'no label', 'desc': 'no label', 'crit': 'no label', });
lyr_AreaParcoAgricolo_25.set('fieldLabels', {'id': 'no label', 'area_ha': 'no label', });
lyr_AreaParcoAgricolo_25.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});