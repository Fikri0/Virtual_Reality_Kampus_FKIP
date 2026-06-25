(function(){
    var script = {
 "start": "this.init(); this.playList_E4110501_FCC9_C31B_41CC_EB8C2112243C.set('selectedIndex', 0); if(!this.get('fullscreenAvailable')) { [this.IconButton_995D995F_88CD_80C1_41D2_FA2933E02AEA].forEach(function(component) { component.set('visible', false); }) }",
 "horizontalAlign": "left",
 "scrollBarOpacity": 0.5,
 "id": "rootPlayer",
 "children": [
  "this.MainViewer",
  "this.Image_70F2C82F_7C98_AB10_41C5_A94074EF4D5A",
  "this.Image_DB8978FB_D744_598D_41DC_8A00426BBA2F",
  "this.Container_995DA95F_88CD_80C1_41DE_FDAFA4A0A41E",
  "this.Container_9D24107D_8C8B_CA2A_41C0_40D98DA75978",
  "this.Image_9C834A50_8C8A_FE79_41CB_FEAA0EFF011F",
  "this.Image_D840D102_D75C_687D_41E2_5A69FB769B4F",
  "this.Image_E26445DD_EFE6_AC7E_41DE_E8DA37C7CAEA",
  "this.Image_E287C216_EFE5_A7CA_41C9_5682F1474932",
  "this.Image_E375B086_EFE3_A4CA_41E5_CBB39B1E10A0",
  "this.ViewerAreaLabeled_89C27C2D_8643_DF28_41CC_82E4940CEC22",
  "this.veilPopupPanorama",
  "this.zoomImagePopupPanorama",
  "this.closeButtonPopupPanorama"
 ],
 "scrollBarVisible": "rollOver",
 "overflow": "visible",
 "width": "100%",
 "scrollBarMargin": 2,
 "borderRadius": 0,
 "paddingLeft": 0,
 "propagateClick": false,
 "minHeight": 20,
 "scrollBarWidth": 10,
 "desktopMipmappingEnabled": false,
 "mobileMipmappingEnabled": false,
 "paddingRight": 0,
 "vrPolyfillScale": 1,
 "verticalAlign": "top",
 "minWidth": 20,
 "layout": "absolute",
 "definitions": [{
 "id": "effect_FEC807C4_EFE3_EC4E_41C3_F6B40BEE1E8B",
 "class": "FadeOutEffect",
 "duration": 1000,
 "easing": "cubic_in_out"
},
{
 "initialPosition": {
  "yaw": 148.69,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "initialSequence": {
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "easing": "cubic_in",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "linear",
    "yawDelta": 323,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "cubic_out",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   }
  ],
  "class": "PanoramaCameraSequence"
 },
 "id": "camera_E7C9560C_FCC9_C129_41DB_319FDB58F923",
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10
},
{
 "id": "effect_FECEE7C8_EFE3_EC47_41E4_B39595C35122",
 "class": "FadeOutEffect",
 "duration": 1000,
 "easing": "cubic_in_out"
},
{
 "initialPosition": {
  "yaw": 87.56,
  "class": "PanoramaCameraPosition",
  "pitch": -2.5
 },
 "initialSequence": {
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "easing": "cubic_in",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "linear",
    "yawDelta": 323,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "cubic_out",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   }
  ],
  "class": "PanoramaCameraSequence"
 },
 "id": "panorama_73259445_795E_1116_41DB_B4DF38EAD57B_camera",
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10
},
{
 "id": "effect_FECF67C2_EFE3_EC4A_41D5_F592358F5755",
 "class": "FadeInEffect",
 "duration": 1000,
 "easing": "cubic_in_out"
},
{
 "frames": [
  {
   "front": {
    "levels": [
     {
      "url": "media/panorama_732897FE_795A_1EF2_41D2_232B328B8366_0/f/0/{row}_{column}.jpg",
      "colCount": 8,
      "height": 4096,
      "width": 4096,
      "tags": "ondemand",
      "rowCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_732897FE_795A_1EF2_41D2_232B328B8366_0/f/1/{row}_{column}.jpg",
      "colCount": 4,
      "height": 2048,
      "width": 2048,
      "tags": "ondemand",
      "rowCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_732897FE_795A_1EF2_41D2_232B328B8366_0/f/2/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "tags": "ondemand",
      "rowCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_732897FE_795A_1EF2_41D2_232B328B8366_0/f/3/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "rowCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "top": {
    "levels": [
     {
      "url": "media/panorama_732897FE_795A_1EF2_41D2_232B328B8366_0/u/0/{row}_{column}.jpg",
      "colCount": 8,
      "height": 4096,
      "width": 4096,
      "tags": "ondemand",
      "rowCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_732897FE_795A_1EF2_41D2_232B328B8366_0/u/1/{row}_{column}.jpg",
      "colCount": 4,
      "height": 2048,
      "width": 2048,
      "tags": "ondemand",
      "rowCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_732897FE_795A_1EF2_41D2_232B328B8366_0/u/2/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "tags": "ondemand",
      "rowCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_732897FE_795A_1EF2_41D2_232B328B8366_0/u/3/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "rowCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "right": {
    "levels": [
     {
      "url": "media/panorama_732897FE_795A_1EF2_41D2_232B328B8366_0/r/0/{row}_{column}.jpg",
      "colCount": 8,
      "height": 4096,
      "width": 4096,
      "tags": "ondemand",
      "rowCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_732897FE_795A_1EF2_41D2_232B328B8366_0/r/1/{row}_{column}.jpg",
      "colCount": 4,
      "height": 2048,
      "width": 2048,
      "tags": "ondemand",
      "rowCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_732897FE_795A_1EF2_41D2_232B328B8366_0/r/2/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "tags": "ondemand",
      "rowCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_732897FE_795A_1EF2_41D2_232B328B8366_0/r/3/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "rowCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "back": {
    "levels": [
     {
      "url": "media/panorama_732897FE_795A_1EF2_41D2_232B328B8366_0/b/0/{row}_{column}.jpg",
      "colCount": 8,
      "height": 4096,
      "width": 4096,
      "tags": "ondemand",
      "rowCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_732897FE_795A_1EF2_41D2_232B328B8366_0/b/1/{row}_{column}.jpg",
      "colCount": 4,
      "height": 2048,
      "width": 2048,
      "tags": "ondemand",
      "rowCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_732897FE_795A_1EF2_41D2_232B328B8366_0/b/2/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "tags": "ondemand",
      "rowCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_732897FE_795A_1EF2_41D2_232B328B8366_0/b/3/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "rowCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "thumbnailUrl": "media/panorama_732897FE_795A_1EF2_41D2_232B328B8366_t.jpg",
   "bottom": {
    "levels": [
     {
      "url": "media/panorama_732897FE_795A_1EF2_41D2_232B328B8366_0/d/0/{row}_{column}.jpg",
      "colCount": 8,
      "height": 4096,
      "width": 4096,
      "tags": "ondemand",
      "rowCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_732897FE_795A_1EF2_41D2_232B328B8366_0/d/1/{row}_{column}.jpg",
      "colCount": 4,
      "height": 2048,
      "width": 2048,
      "tags": "ondemand",
      "rowCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_732897FE_795A_1EF2_41D2_232B328B8366_0/d/2/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "tags": "ondemand",
      "rowCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_732897FE_795A_1EF2_41D2_232B328B8366_0/d/3/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "rowCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "left": {
    "levels": [
     {
      "url": "media/panorama_732897FE_795A_1EF2_41D2_232B328B8366_0/l/0/{row}_{column}.jpg",
      "colCount": 8,
      "height": 4096,
      "width": 4096,
      "tags": "ondemand",
      "rowCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_732897FE_795A_1EF2_41D2_232B328B8366_0/l/1/{row}_{column}.jpg",
      "colCount": 4,
      "height": 2048,
      "width": 2048,
      "tags": "ondemand",
      "rowCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_732897FE_795A_1EF2_41D2_232B328B8366_0/l/2/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "tags": "ondemand",
      "rowCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_732897FE_795A_1EF2_41D2_232B328B8366_0/l/3/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "rowCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "class": "CubicPanoramaFrame"
  }
 ],
 "label": "Jalan Masuk 1",
 "mapLocations": [
  {
   "map": "this.map_81A7C7EC_8C9A_762A_41DA_60D98A2DDD74",
   "x": 7139.35,
   "angle": -155.31,
   "y": 5077.94,
   "class": "PanoramaMapLocation"
  }
 ],
 "id": "panorama_732897FE_795A_1EF2_41D2_232B328B8366",
 "class": "Panorama",
 "overlays": [
  "this.overlay_68329017_797E_1132_41D9_4A43DED4B69B",
  "this.overlay_6818F1F7_797E_32F2_41BE_FF50D45EF3A8",
  "this.overlay_937CDF8B_864E_D9E8_41DD_D1826AB3A649"
 ],
 "partial": false,
 "adjacentPanoramas": [
  {
   "backwardYaw": -147.24,
   "yaw": -23.54,
   "distance": 1,
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_76DBDE64_7966_1116_41DE_3E095CADAC22"
  },
  {
   "backwardYaw": -93.07,
   "yaw": 155.92,
   "distance": 1,
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_73259445_795E_1116_41DB_B4DF38EAD57B"
  }
 ],
 "hfov": 360,
 "pitch": 0,
 "vfov": 180,
 "thumbnailUrl": "media/panorama_732897FE_795A_1EF2_41D2_232B328B8366_t.jpg",
 "hfovMax": 130
},
{
 "initialPosition": {
  "yaw": -126.84,
  "class": "PanoramaCameraPosition",
  "pitch": 9.01
 },
 "automaticZoomSpeed": 10,
 "displayOriginPosition": {
  "hfov": 165,
  "yaw": -126.84,
  "class": "RotationalCameraDisplayPosition",
  "pitch": -90,
  "stereographicFactor": 1
 },
 "id": "panorama_730DE196_795A_3333_41DD_463039028651_camera",
 "class": "PanoramaCamera",
 "displayMovements": [
  {
   "class": "TargetRotationalCameraDisplayMovement",
   "duration": 1000,
   "easing": "linear"
  },
  {
   "targetPitch": 9.01,
   "targetStereographicFactor": 0,
   "class": "TargetRotationalCameraDisplayMovement",
   "duration": 5000,
   "easing": "cubic_in_out"
  }
 ]
},
{
 "frames": [
  {
   "front": {
    "levels": [
     {
      "url": "media/panorama_732C3B40_795E_770E_41CC_1473FC0A1A20_0/f/0/{row}_{column}.jpg",
      "colCount": 8,
      "height": 4096,
      "width": 4096,
      "tags": "ondemand",
      "rowCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_732C3B40_795E_770E_41CC_1473FC0A1A20_0/f/1/{row}_{column}.jpg",
      "colCount": 4,
      "height": 2048,
      "width": 2048,
      "tags": "ondemand",
      "rowCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_732C3B40_795E_770E_41CC_1473FC0A1A20_0/f/2/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "tags": "ondemand",
      "rowCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_732C3B40_795E_770E_41CC_1473FC0A1A20_0/f/3/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "rowCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "top": {
    "levels": [
     {
      "url": "media/panorama_732C3B40_795E_770E_41CC_1473FC0A1A20_0/u/0/{row}_{column}.jpg",
      "colCount": 8,
      "height": 4096,
      "width": 4096,
      "tags": "ondemand",
      "rowCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_732C3B40_795E_770E_41CC_1473FC0A1A20_0/u/1/{row}_{column}.jpg",
      "colCount": 4,
      "height": 2048,
      "width": 2048,
      "tags": "ondemand",
      "rowCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_732C3B40_795E_770E_41CC_1473FC0A1A20_0/u/2/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "tags": "ondemand",
      "rowCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_732C3B40_795E_770E_41CC_1473FC0A1A20_0/u/3/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "rowCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "right": {
    "levels": [
     {
      "url": "media/panorama_732C3B40_795E_770E_41CC_1473FC0A1A20_0/r/0/{row}_{column}.jpg",
      "colCount": 8,
      "height": 4096,
      "width": 4096,
      "tags": "ondemand",
      "rowCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_732C3B40_795E_770E_41CC_1473FC0A1A20_0/r/1/{row}_{column}.jpg",
      "colCount": 4,
      "height": 2048,
      "width": 2048,
      "tags": "ondemand",
      "rowCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_732C3B40_795E_770E_41CC_1473FC0A1A20_0/r/2/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "tags": "ondemand",
      "rowCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_732C3B40_795E_770E_41CC_1473FC0A1A20_0/r/3/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "rowCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "back": {
    "levels": [
     {
      "url": "media/panorama_732C3B40_795E_770E_41CC_1473FC0A1A20_0/b/0/{row}_{column}.jpg",
      "colCount": 8,
      "height": 4096,
      "width": 4096,
      "tags": "ondemand",
      "rowCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_732C3B40_795E_770E_41CC_1473FC0A1A20_0/b/1/{row}_{column}.jpg",
      "colCount": 4,
      "height": 2048,
      "width": 2048,
      "tags": "ondemand",
      "rowCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_732C3B40_795E_770E_41CC_1473FC0A1A20_0/b/2/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "tags": "ondemand",
      "rowCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_732C3B40_795E_770E_41CC_1473FC0A1A20_0/b/3/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "rowCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "thumbnailUrl": "media/panorama_732C3B40_795E_770E_41CC_1473FC0A1A20_t.jpg",
   "bottom": {
    "levels": [
     {
      "url": "media/panorama_732C3B40_795E_770E_41CC_1473FC0A1A20_0/d/0/{row}_{column}.jpg",
      "colCount": 8,
      "height": 4096,
      "width": 4096,
      "tags": "ondemand",
      "rowCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_732C3B40_795E_770E_41CC_1473FC0A1A20_0/d/1/{row}_{column}.jpg",
      "colCount": 4,
      "height": 2048,
      "width": 2048,
      "tags": "ondemand",
      "rowCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_732C3B40_795E_770E_41CC_1473FC0A1A20_0/d/2/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "tags": "ondemand",
      "rowCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_732C3B40_795E_770E_41CC_1473FC0A1A20_0/d/3/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "rowCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "left": {
    "levels": [
     {
      "url": "media/panorama_732C3B40_795E_770E_41CC_1473FC0A1A20_0/l/0/{row}_{column}.jpg",
      "colCount": 8,
      "height": 4096,
      "width": 4096,
      "tags": "ondemand",
      "rowCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_732C3B40_795E_770E_41CC_1473FC0A1A20_0/l/1/{row}_{column}.jpg",
      "colCount": 4,
      "height": 2048,
      "width": 2048,
      "tags": "ondemand",
      "rowCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_732C3B40_795E_770E_41CC_1473FC0A1A20_0/l/2/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "tags": "ondemand",
      "rowCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_732C3B40_795E_770E_41CC_1473FC0A1A20_0/l/3/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "rowCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "class": "CubicPanoramaFrame"
  }
 ],
 "label": "Jalan Masuk 4",
 "mapLocations": [
  {
   "map": "this.map_81A7C7EC_8C9A_762A_41DA_60D98A2DDD74",
   "x": 7182.27,
   "angle": -254.35,
   "y": 2993.68,
   "class": "PanoramaMapLocation"
  }
 ],
 "id": "panorama_732C3B40_795E_770E_41CC_1473FC0A1A20",
 "class": "Panorama",
 "overlays": [
  "this.overlay_684C4536_797A_1373_41A7_98C1BBB267FD",
  "this.overlay_6AE09342_797A_1713_41D3_2D641E961946"
 ],
 "partial": false,
 "adjacentPanoramas": [
  {
   "backwardYaw": -90.51,
   "yaw": 55.11,
   "distance": 1,
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_732C4028_795E_111F_41D2_D52E4FD149C5"
  },
  {
   "backwardYaw": -6.27,
   "yaw": 168.34,
   "distance": 1,
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_7329E6F5_795E_3EF6_41D8_241E9964F41D"
  }
 ],
 "hfov": 360,
 "pitch": 0,
 "vfov": 180,
 "thumbnailUrl": "media/panorama_732C3B40_795E_770E_41CC_1473FC0A1A20_t.jpg",
 "hfovMax": 130
},
{
 "levels": [
  {
   "url": "media/popup_765D7BE6_798A_8F72_41C0_3A74AA99D3F1_0_0.png",
   "width": 3518,
   "class": "ImageResourceLevel",
   "height": 2479
  },
  {
   "url": "media/popup_765D7BE6_798A_8F72_41C0_3A74AA99D3F1_0_1.png",
   "width": 2047,
   "class": "ImageResourceLevel",
   "height": 1443
  },
  {
   "url": "media/popup_765D7BE6_798A_8F72_41C0_3A74AA99D3F1_0_2.png",
   "width": 1023,
   "class": "ImageResourceLevel",
   "height": 721
  },
  {
   "url": "media/popup_765D7BE6_798A_8F72_41C0_3A74AA99D3F1_0_3.png",
   "width": 511,
   "class": "ImageResourceLevel",
   "height": 360
  }
 ],
 "id": "ImageResource_68A80D6E_799B_8B72_41B8_29D9B1ED38A5",
 "class": "ImageResource"
},
{
 "id": "effect_FEC2E7D0_EFE3_EC46_41DC_245CC485653A",
 "class": "FadeOutEffect",
 "duration": 1000,
 "easing": "cubic_in_out"
},
{
 "id": "effect_FEC307D0_EFE3_EC46_41E5_9ADFA3A82EA6",
 "class": "FadeOutEffect",
 "duration": 1000,
 "easing": "cubic_in_out"
},
{
 "frames": [
  {
   "front": {
    "levels": [
     {
      "url": "media/panorama_732A663F_795A_1172_41DA_08FB976B5F29_0/f/0/{row}_{column}.jpg",
      "colCount": 8,
      "height": 4096,
      "width": 4096,
      "tags": "ondemand",
      "rowCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_732A663F_795A_1172_41DA_08FB976B5F29_0/f/1/{row}_{column}.jpg",
      "colCount": 4,
      "height": 2048,
      "width": 2048,
      "tags": "ondemand",
      "rowCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_732A663F_795A_1172_41DA_08FB976B5F29_0/f/2/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "tags": "ondemand",
      "rowCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_732A663F_795A_1172_41DA_08FB976B5F29_0/f/3/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "rowCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "top": {
    "levels": [
     {
      "url": "media/panorama_732A663F_795A_1172_41DA_08FB976B5F29_0/u/0/{row}_{column}.jpg",
      "colCount": 8,
      "height": 4096,
      "width": 4096,
      "tags": "ondemand",
      "rowCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_732A663F_795A_1172_41DA_08FB976B5F29_0/u/1/{row}_{column}.jpg",
      "colCount": 4,
      "height": 2048,
      "width": 2048,
      "tags": "ondemand",
      "rowCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_732A663F_795A_1172_41DA_08FB976B5F29_0/u/2/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "tags": "ondemand",
      "rowCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_732A663F_795A_1172_41DA_08FB976B5F29_0/u/3/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "rowCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "right": {
    "levels": [
     {
      "url": "media/panorama_732A663F_795A_1172_41DA_08FB976B5F29_0/r/0/{row}_{column}.jpg",
      "colCount": 8,
      "height": 4096,
      "width": 4096,
      "tags": "ondemand",
      "rowCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_732A663F_795A_1172_41DA_08FB976B5F29_0/r/1/{row}_{column}.jpg",
      "colCount": 4,
      "height": 2048,
      "width": 2048,
      "tags": "ondemand",
      "rowCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_732A663F_795A_1172_41DA_08FB976B5F29_0/r/2/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "tags": "ondemand",
      "rowCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_732A663F_795A_1172_41DA_08FB976B5F29_0/r/3/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "rowCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "back": {
    "levels": [
     {
      "url": "media/panorama_732A663F_795A_1172_41DA_08FB976B5F29_0/b/0/{row}_{column}.jpg",
      "colCount": 8,
      "height": 4096,
      "width": 4096,
      "tags": "ondemand",
      "rowCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_732A663F_795A_1172_41DA_08FB976B5F29_0/b/1/{row}_{column}.jpg",
      "colCount": 4,
      "height": 2048,
      "width": 2048,
      "tags": "ondemand",
      "rowCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_732A663F_795A_1172_41DA_08FB976B5F29_0/b/2/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "tags": "ondemand",
      "rowCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_732A663F_795A_1172_41DA_08FB976B5F29_0/b/3/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "rowCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "thumbnailUrl": "media/panorama_732A663F_795A_1172_41DA_08FB976B5F29_t.jpg",
   "bottom": {
    "levels": [
     {
      "url": "media/panorama_732A663F_795A_1172_41DA_08FB976B5F29_0/d/0/{row}_{column}.jpg",
      "colCount": 8,
      "height": 4096,
      "width": 4096,
      "tags": "ondemand",
      "rowCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_732A663F_795A_1172_41DA_08FB976B5F29_0/d/1/{row}_{column}.jpg",
      "colCount": 4,
      "height": 2048,
      "width": 2048,
      "tags": "ondemand",
      "rowCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_732A663F_795A_1172_41DA_08FB976B5F29_0/d/2/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "tags": "ondemand",
      "rowCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_732A663F_795A_1172_41DA_08FB976B5F29_0/d/3/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "rowCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "left": {
    "levels": [
     {
      "url": "media/panorama_732A663F_795A_1172_41DA_08FB976B5F29_0/l/0/{row}_{column}.jpg",
      "colCount": 8,
      "height": 4096,
      "width": 4096,
      "tags": "ondemand",
      "rowCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_732A663F_795A_1172_41DA_08FB976B5F29_0/l/1/{row}_{column}.jpg",
      "colCount": 4,
      "height": 2048,
      "width": 2048,
      "tags": "ondemand",
      "rowCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_732A663F_795A_1172_41DA_08FB976B5F29_0/l/2/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "tags": "ondemand",
      "rowCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_732A663F_795A_1172_41DA_08FB976B5F29_0/l/3/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "rowCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "class": "CubicPanoramaFrame"
  }
 ],
 "label": "IMG_20260414_121112_00_078",
 "id": "panorama_732A663F_795A_1172_41DA_08FB976B5F29",
 "class": "Panorama",
 "overlays": [
  "this.overlay_E6950FD0_F022_BC46_41E1_E6C5FEA3F2FD",
  "this.overlay_8940EA49_864C_AFF1_41D8_B4C4C568CBE3",
  "this.overlay_89AD2BF2_8643_EC92_41D5_B447BE9611BF",
  "this.overlay_955BD558_86DE_7862_4180_B86C82E09447"
 ],
 "partial": false,
 "adjacentPanoramas": [
  {
   "backwardYaw": -73.87,
   "yaw": 138.95,
   "distance": 1,
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_73C3C913_795A_1332_418B_6DB82AA86B9A"
  },
  {
   "backwardYaw": -177.08,
   "yaw": 2.15,
   "distance": 1,
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_733B1881_795A_310E_41D0_71EE0B4E7C7D"
  },
  {
   "backwardYaw": 167.2,
   "yaw": -31.31,
   "distance": 1,
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_7339EA8B_795A_1112_41D9_B4821535CB6C"
  }
 ],
 "hfov": 360,
 "pitch": 0,
 "vfov": 180,
 "thumbnailUrl": "media/panorama_732A663F_795A_1172_41DA_08FB976B5F29_t.jpg",
 "hfovMax": 130
},
{
 "fieldOfViewOverlayInsideColor": "#FFFFFF",
 "id": "map_968B4330_867E_E938_41D3_3E0E0053A7B8",
 "class": "Map",
 "fieldOfViewOverlayOutsideColor": "#000000",
 "width": 7723,
 "label": "Full Maps tanpa bg",
 "image": {
  "levels": [
   {
    "url": "media/map_968B4330_867E_E938_41D3_3E0E0053A7B8.png",
    "width": 3200,
    "class": "ImageResourceLevel",
    "height": 2356
   },
   {
    "url": "media/map_968B4330_867E_E938_41D3_3E0E0053A7B8_lq.png",
    "width": 298,
    "tags": "preload",
    "class": "ImageResourceLevel",
    "height": 220
   }
  ],
  "class": "ImageResource"
 },
 "minimumZoomFactor": 0.5,
 "overlays": [
  "this.overlay_8AF6F1FB_86BE_9826_41DF_680BEA8B32BD",
  "this.overlay_8B86BCEE_86BD_883E_41D8_841EC407194A",
  "this.overlay_8A30A893_86BD_88E6_41CC_EE41C868D6C1",
  "this.overlay_8BF835D7_86C2_B86E_41CB_E391DC95FF32",
  "this.overlay_8BDDB7D1_86C3_9862_41AE_DE6E25461693",
  "this.overlay_8A36AE74_86C2_8821_41AE_AD0882BA6A6D",
  "this.overlay_8A606ACC_86C2_8862_41C5_317E8F31F303",
  "this.overlay_8BCBF555_86C2_B862_41DB_F2F9E23733CF",
  "this.overlay_8ADEAF82_86C6_88E6_41B1_C0D290E5EE79",
  "this.overlay_8A3B9C44_86C6_8862_41D4_8056BF0DBDCE"
 ],
 "fieldOfViewOverlayInsideOpacity": 0.4,
 "thumbnailUrl": "media/map_968B4330_867E_E938_41D3_3E0E0053A7B8_t.png",
 "fieldOfViewOverlayRadiusScale": 0.3,
 "fieldOfViewOverlayOutsideOpacity": 0,
 "initialZoomFactor": 1,
 "scaleMode": "fit_inside",
 "maximumZoomFactor": 1.2,
 "height": 5687
},
{
 "levels": [
  {
   "url": "media/popup_E47FDB81_FCCB_471B_41E2_0391083F6A43_0_0.jpg",
   "width": 1414,
   "class": "ImageResourceLevel",
   "height": 2000
  },
  {
   "url": "media/popup_E47FDB81_FCCB_471B_41E2_0391083F6A43_0_1.jpg",
   "width": 723,
   "class": "ImageResourceLevel",
   "height": 1024
  },
  {
   "url": "media/popup_E47FDB81_FCCB_471B_41E2_0391083F6A43_0_2.jpg",
   "width": 361,
   "class": "ImageResourceLevel",
   "height": 512
  }
 ],
 "id": "ImageResource_E402D520_FCC9_C319_41EC_66828CA39340",
 "class": "ImageResource"
},
{
 "id": "effect_FECEF7CA_EFE3_EC5A_41E3_3CCDA313D683",
 "class": "FadeOutEffect",
 "duration": 1000,
 "easing": "cubic_in_out"
},
{
 "initialPosition": {
  "yaw": -149.47,
  "class": "PanoramaCameraPosition",
  "pitch": -2.81
 },
 "initialSequence": {
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "easing": "cubic_in",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "linear",
    "yawDelta": 323,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "cubic_out",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   }
  ],
  "class": "PanoramaCameraSequence"
 },
 "id": "panorama_76DBDE64_7966_1116_41DE_3E095CADAC22_camera",
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10
},
{
 "id": "effect_FECF27C4_EFE3_EC4E_41E1_6C6F6F88BEE3",
 "class": "FadeOutEffect",
 "duration": 1000,
 "easing": "cubic_in_out"
},
{
 "id": "effect_FECC47CB_EFE3_EC5A_41BD_44C65694AE70",
 "class": "FadeOutEffect",
 "duration": 1000,
 "easing": "cubic_in_out"
},
{
 "hideDuration": 500,
 "rotationX": 0,
 "yaw": 175.13,
 "rotationZ": 0,
 "showEasing": "cubic_in",
 "rotationY": 0,
 "showDuration": 500,
 "popupMaxWidth": "95%",
 "popupDistance": 100,
 "class": "PopupPanoramaOverlay",
 "popupMaxHeight": "95%",
 "id": "popup_696EE9D2_798E_8B52_41D6_2D020A5B5C72",
 "image": {
  "levels": [
   {
    "url": "media/popup_696EE9D2_798E_8B52_41D6_2D020A5B5C72_0_3.png",
    "width": 453,
    "class": "ImageResourceLevel",
    "height": 1024
   }
  ],
  "class": "ImageResource"
 },
 "pitch": -13.89,
 "hideEasing": "cubic_out",
 "hfov": 1.46
},
{
 "id": "effect_FECCB7CB_EFE3_EC5A_41E5_CC6FA31505A4",
 "class": "FadeOutEffect",
 "duration": 1000,
 "easing": "cubic_in_out"
},
{
 "initialPosition": {
  "yaw": 2.92,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "initialSequence": {
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "easing": "cubic_in",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "linear",
    "yawDelta": 323,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "cubic_out",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   }
  ],
  "class": "PanoramaCameraSequence"
 },
 "id": "camera_E74BE709_FCC9_CF2A_41E3_56866A877D72",
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10
},
{
 "initialPosition": {
  "yaw": 167.8,
  "class": "PanoramaCameraPosition",
  "pitch": -1.56
 },
 "initialSequence": {
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "easing": "cubic_in",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "linear",
    "yawDelta": 323,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "cubic_out",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   }
  ],
  "class": "PanoramaCameraSequence"
 },
 "id": "panorama_733590C3_795E_F112_41B8_CB3EED805644_camera",
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10
},
{
 "levels": [
  {
   "url": "media/popup_762D2A32_798B_88D3_41D5_560043672137_0_0.png",
   "width": 3518,
   "class": "ImageResourceLevel",
   "height": 2479
  },
  {
   "url": "media/popup_762D2A32_798B_88D3_41D5_560043672137_0_1.png",
   "width": 2047,
   "class": "ImageResourceLevel",
   "height": 1443
  },
  {
   "url": "media/popup_762D2A32_798B_88D3_41D5_560043672137_0_2.png",
   "width": 1023,
   "class": "ImageResourceLevel",
   "height": 721
  },
  {
   "url": "media/popup_762D2A32_798B_88D3_41D5_560043672137_0_3.png",
   "width": 511,
   "class": "ImageResourceLevel",
   "height": 360
  }
 ],
 "id": "ImageResource_68A85D6F_799B_8B71_41DD_893C604BF300",
 "class": "ImageResource"
},
{
 "id": "effect_FEC207D0_EFE3_EC46_41E1_3DB6A09260FD",
 "class": "FadeOutEffect",
 "duration": 1000,
 "easing": "cubic_in_out"
},
{
 "initialPosition": {
  "yaw": -156.02,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "initialSequence": {
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "easing": "cubic_in",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "linear",
    "yawDelta": 323,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "cubic_out",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   }
  ],
  "class": "PanoramaCameraSequence"
 },
 "id": "camera_E430256C_FCC9_C3E9_41EA_AB82DF18DF64",
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10
},
{
 "id": "effect_FECC57C8_EFE3_EC47_41BE_D84942E7AD2E",
 "class": "FadeOutEffect",
 "duration": 1000,
 "easing": "cubic_in_out"
},
{
 "initialPosition": {
  "yaw": -12.25,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "initialSequence": {
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "easing": "cubic_in",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "linear",
    "yawDelta": 323,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "cubic_out",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   }
  ],
  "class": "PanoramaCameraSequence"
 },
 "id": "camera_E7FD9624_FCC9_C119_41CE_3C5A6052F6E5",
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10
},
{
 "levels": [
  {
   "url": "media/popup_76365BC2_798A_8FB3_41D7_CA5C9A27B656_0_0.png",
   "width": 3518,
   "class": "ImageResourceLevel",
   "height": 2479
  },
  {
   "url": "media/popup_76365BC2_798A_8FB3_41D7_CA5C9A27B656_0_1.png",
   "width": 2047,
   "class": "ImageResourceLevel",
   "height": 1443
  },
  {
   "url": "media/popup_76365BC2_798A_8FB3_41D7_CA5C9A27B656_0_2.png",
   "width": 1023,
   "class": "ImageResourceLevel",
   "height": 721
  },
  {
   "url": "media/popup_76365BC2_798A_8FB3_41D7_CA5C9A27B656_0_3.png",
   "width": 511,
   "class": "ImageResourceLevel",
   "height": 360
  }
 ],
 "id": "ImageResource_68A58D6B_799B_8B72_419E_B70A85939243",
 "class": "ImageResource"
},
{
 "id": "effect_FECCF7CE_EFE3_EC5A_41DB_489F36BD4743",
 "class": "FadeOutEffect",
 "duration": 1000,
 "easing": "cubic_in_out"
},
{
 "id": "effect_FEC3E7D0_EFE3_EC46_41B9_9B7818F62CD8",
 "class": "FadeOutEffect",
 "duration": 1000,
 "easing": "cubic_in_out"
},
{
 "id": "effect_FEC837C1_EFE3_EC46_41D6_0DC86554E6BB",
 "class": "FadeOutEffect",
 "duration": 1000,
 "easing": "cubic_in_out"
},
{
 "id": "effect_FECD07C8_EFE3_EC47_41D4_2B353C89471E",
 "class": "FadeInEffect",
 "duration": 1000,
 "easing": "cubic_in_out"
},
{
 "initialPosition": {
  "yaw": -124.89,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "initialSequence": {
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "easing": "cubic_in",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "linear",
    "yawDelta": 323,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "cubic_out",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   }
  ],
  "class": "PanoramaCameraSequence"
 },
 "id": "camera_E714574E_FCC9_CF29_41DA_D2E05820FD08",
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10
},
{
 "hideDuration": 500,
 "rotationX": 0,
 "yaw": -149.08,
 "rotationZ": 0,
 "showEasing": "cubic_in",
 "rotationY": 0,
 "showDuration": 500,
 "popupMaxWidth": "95%",
 "popupDistance": 100,
 "class": "PopupPanoramaOverlay",
 "popupMaxHeight": "95%",
 "id": "popup_762D2A32_798B_88D3_41D5_560043672137",
 "image": {
  "levels": [
   {
    "url": "media/popup_762D2A32_798B_88D3_41D5_560043672137_0_2.png",
    "width": 1023,
    "class": "ImageResourceLevel",
    "height": 721
   }
  ],
  "class": "ImageResource"
 },
 "pitch": 1.33,
 "hideEasing": "cubic_out",
 "hfov": 3.36
},
{
 "id": "effect_FEC827C2_EFE3_EC4A_41DD_00400BF2600C",
 "class": "FadeOutEffect",
 "duration": 1000,
 "easing": "cubic_in_out"
},
{
 "levels": [
  {
   "url": "media/popup_696EE9D2_798E_8B52_41D6_2D020A5B5C72_0_0.png",
   "width": 2099,
   "class": "ImageResourceLevel",
   "height": 4740
  },
  {
   "url": "media/popup_696EE9D2_798E_8B52_41D6_2D020A5B5C72_0_1.png",
   "width": 1813,
   "class": "ImageResourceLevel",
   "height": 4096
  },
  {
   "url": "media/popup_696EE9D2_798E_8B52_41D6_2D020A5B5C72_0_2.png",
   "width": 906,
   "class": "ImageResourceLevel",
   "height": 2048
  },
  {
   "url": "media/popup_696EE9D2_798E_8B52_41D6_2D020A5B5C72_0_3.png",
   "width": 453,
   "class": "ImageResourceLevel",
   "height": 1024
  },
  {
   "url": "media/popup_696EE9D2_798E_8B52_41D6_2D020A5B5C72_0_4.png",
   "width": 226,
   "class": "ImageResourceLevel",
   "height": 512
  }
 ],
 "id": "ImageResource_68A91D71_799B_8B6E_41CC_A309AC36F7EF",
 "class": "ImageResource"
},
{
 "frames": [
  {
   "front": {
    "levels": [
     {
      "url": "media/panorama_733590C3_795E_F112_41B8_CB3EED805644_0/f/0/{row}_{column}.jpg",
      "colCount": 8,
      "height": 4096,
      "width": 4096,
      "tags": "ondemand",
      "rowCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_733590C3_795E_F112_41B8_CB3EED805644_0/f/1/{row}_{column}.jpg",
      "colCount": 4,
      "height": 2048,
      "width": 2048,
      "tags": "ondemand",
      "rowCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_733590C3_795E_F112_41B8_CB3EED805644_0/f/2/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "tags": "ondemand",
      "rowCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_733590C3_795E_F112_41B8_CB3EED805644_0/f/3/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "rowCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "top": {
    "levels": [
     {
      "url": "media/panorama_733590C3_795E_F112_41B8_CB3EED805644_0/u/0/{row}_{column}.jpg",
      "colCount": 8,
      "height": 4096,
      "width": 4096,
      "tags": "ondemand",
      "rowCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_733590C3_795E_F112_41B8_CB3EED805644_0/u/1/{row}_{column}.jpg",
      "colCount": 4,
      "height": 2048,
      "width": 2048,
      "tags": "ondemand",
      "rowCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_733590C3_795E_F112_41B8_CB3EED805644_0/u/2/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "tags": "ondemand",
      "rowCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_733590C3_795E_F112_41B8_CB3EED805644_0/u/3/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "rowCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "right": {
    "levels": [
     {
      "url": "media/panorama_733590C3_795E_F112_41B8_CB3EED805644_0/r/0/{row}_{column}.jpg",
      "colCount": 8,
      "height": 4096,
      "width": 4096,
      "tags": "ondemand",
      "rowCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_733590C3_795E_F112_41B8_CB3EED805644_0/r/1/{row}_{column}.jpg",
      "colCount": 4,
      "height": 2048,
      "width": 2048,
      "tags": "ondemand",
      "rowCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_733590C3_795E_F112_41B8_CB3EED805644_0/r/2/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "tags": "ondemand",
      "rowCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_733590C3_795E_F112_41B8_CB3EED805644_0/r/3/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "rowCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "back": {
    "levels": [
     {
      "url": "media/panorama_733590C3_795E_F112_41B8_CB3EED805644_0/b/0/{row}_{column}.jpg",
      "colCount": 8,
      "height": 4096,
      "width": 4096,
      "tags": "ondemand",
      "rowCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_733590C3_795E_F112_41B8_CB3EED805644_0/b/1/{row}_{column}.jpg",
      "colCount": 4,
      "height": 2048,
      "width": 2048,
      "tags": "ondemand",
      "rowCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_733590C3_795E_F112_41B8_CB3EED805644_0/b/2/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "tags": "ondemand",
      "rowCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_733590C3_795E_F112_41B8_CB3EED805644_0/b/3/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "rowCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "thumbnailUrl": "media/panorama_733590C3_795E_F112_41B8_CB3EED805644_t.jpg",
   "bottom": {
    "levels": [
     {
      "url": "media/panorama_733590C3_795E_F112_41B8_CB3EED805644_0/d/0/{row}_{column}.jpg",
      "colCount": 8,
      "height": 4096,
      "width": 4096,
      "tags": "ondemand",
      "rowCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_733590C3_795E_F112_41B8_CB3EED805644_0/d/1/{row}_{column}.jpg",
      "colCount": 4,
      "height": 2048,
      "width": 2048,
      "tags": "ondemand",
      "rowCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_733590C3_795E_F112_41B8_CB3EED805644_0/d/2/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "tags": "ondemand",
      "rowCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_733590C3_795E_F112_41B8_CB3EED805644_0/d/3/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "rowCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "left": {
    "levels": [
     {
      "url": "media/panorama_733590C3_795E_F112_41B8_CB3EED805644_0/l/0/{row}_{column}.jpg",
      "colCount": 8,
      "height": 4096,
      "width": 4096,
      "tags": "ondemand",
      "rowCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_733590C3_795E_F112_41B8_CB3EED805644_0/l/1/{row}_{column}.jpg",
      "colCount": 4,
      "height": 2048,
      "width": 2048,
      "tags": "ondemand",
      "rowCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_733590C3_795E_F112_41B8_CB3EED805644_0/l/2/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "tags": "ondemand",
      "rowCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_733590C3_795E_F112_41B8_CB3EED805644_0/l/3/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "rowCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "class": "CubicPanoramaFrame"
  }
 ],
 "label": "Jalan Masuk 6",
 "mapLocations": [
  {
   "map": "this.map_81A7C7EC_8C9A_762A_41DA_60D98A2DDD74",
   "x": 5871.04,
   "angle": 98.87,
   "y": 2961.99,
   "class": "PanoramaMapLocation"
  }
 ],
 "id": "panorama_733590C3_795E_F112_41B8_CB3EED805644",
 "class": "Panorama",
 "overlays": [
  "this.overlay_6820DD75_7966_F3F6_41CA_314629390F58",
  "this.overlay_6B75F511_7966_330E_41C1_69FB2EAB4368"
 ],
 "partial": false,
 "adjacentPanoramas": [
  {
   "backwardYaw": -113.93,
   "yaw": -11.67,
   "distance": 1,
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_7337AB58_795E_173E_41D0_979CD2C06DC4"
  },
  {
   "backwardYaw": 175.14,
   "yaw": 167.75,
   "distance": 1,
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_7329E6F5_795E_3EF6_41D8_241E9964F41D"
  }
 ],
 "hfov": 360,
 "pitch": 0,
 "vfov": 180,
 "thumbnailUrl": "media/panorama_733590C3_795E_F112_41B8_CB3EED805644_t.jpg",
 "hfovMax": 130
},
{
 "id": "effect_FECD97CB_EFE3_EC5A_41C6_1EA4167B83D5",
 "class": "FadeOutEffect",
 "duration": 1000,
 "easing": "cubic_in_out"
},
{
 "levels": [
  {
   "url": "media/popup_E9D9B055_FCD9_C13B_41D7_72D0D6D3BD06_0_0.jpg",
   "width": 1414,
   "class": "ImageResourceLevel",
   "height": 2000
  },
  {
   "url": "media/popup_E9D9B055_FCD9_C13B_41D7_72D0D6D3BD06_0_1.jpg",
   "width": 723,
   "class": "ImageResourceLevel",
   "height": 1024
  },
  {
   "url": "media/popup_E9D9B055_FCD9_C13B_41D7_72D0D6D3BD06_0_2.jpg",
   "width": 361,
   "class": "ImageResourceLevel",
   "height": 512
  }
 ],
 "id": "ImageResource_EE9624A3_FCD8_C11E_41C4_BD10BA9AD5DB",
 "class": "ImageResource"
},
{
 "hideDuration": 500,
 "rotationX": 0,
 "yaw": -155,
 "rotationZ": 0,
 "showEasing": "cubic_in",
 "rotationY": 0,
 "showDuration": 500,
 "popupMaxWidth": "95%",
 "popupDistance": 100,
 "class": "PopupPanoramaOverlay",
 "popupMaxHeight": "95%",
 "id": "popup_76355946_798B_88B2_41DD_AFBF91D1320D",
 "image": {
  "levels": [
   {
    "url": "media/popup_76355946_798B_88B2_41DD_AFBF91D1320D_0_2.png",
    "width": 1023,
    "class": "ImageResourceLevel",
    "height": 721
   }
  ],
  "class": "ImageResource"
 },
 "pitch": -6.19,
 "hideEasing": "cubic_out",
 "hfov": 3.34
},
{
 "id": "effect_FECF97C5_EFE3_EC4E_41AD_438C2E45CD3F",
 "class": "FadeOutEffect",
 "duration": 1000,
 "easing": "cubic_in_out"
},
{
 "id": "effect_FEC8C7C2_EFE3_EC4A_41E2_51D34AAACE41",
 "class": "FadeOutEffect",
 "duration": 1000,
 "easing": "cubic_in_out"
},
{
 "id": "effect_FECD87CB_EFE3_EC5A_41D7_7484C1FB54EE",
 "class": "FadeOutEffect",
 "duration": 1000,
 "easing": "cubic_in_out"
},
{
 "id": "effect_FECE57C5_EFE3_EC4E_41E6_2F074EEC0B53",
 "class": "FadeOutEffect",
 "duration": 1000,
 "easing": "cubic_in_out"
},
{
 "id": "effect_FEC387CE_EFE3_EC5A_41E5_8B11D1B23D55",
 "class": "FadeOutEffect",
 "duration": 1000,
 "easing": "cubic_in_out"
},
{
 "viewerArea": "this.MainViewer",
 "id": "MainViewerMapPlayer",
 "movementMode": "constrained",
 "class": "MapPlayer"
},
{
 "levels": [
  {
   "url": "media/popup_763FC8FB_798A_8951_41DA_C940055C8CA1_0_0.png",
   "width": 3518,
   "class": "ImageResourceLevel",
   "height": 2479
  },
  {
   "url": "media/popup_763FC8FB_798A_8951_41DA_C940055C8CA1_0_1.png",
   "width": 2047,
   "class": "ImageResourceLevel",
   "height": 1443
  },
  {
   "url": "media/popup_763FC8FB_798A_8951_41DA_C940055C8CA1_0_2.png",
   "width": 1023,
   "class": "ImageResourceLevel",
   "height": 721
  },
  {
   "url": "media/popup_763FC8FB_798A_8951_41DA_C940055C8CA1_0_3.png",
   "width": 511,
   "class": "ImageResourceLevel",
   "height": 360
  }
 ],
 "id": "ImageResource_68A65D6C_799B_8B77_41D5_E5F02E01DCDF",
 "class": "ImageResource"
},
{
 "id": "effect_FECFB7C5_EFE3_EC4E_41E2_A52EDF50BD29",
 "class": "FadeInEffect",
 "duration": 1000,
 "easing": "cubic_in_out"
},
{
 "id": "effect_FECC47CE_EFE3_EC5A_41D8_B574660FF64C",
 "class": "FadeOutEffect",
 "duration": 1000,
 "easing": "cubic_in_out"
},
{
 "frames": [
  {
   "front": {
    "levels": [
     {
      "url": "media/panorama_7339EA8B_795A_1112_41D9_B4821535CB6C_0/f/0/{row}_{column}.jpg",
      "colCount": 8,
      "height": 4096,
      "width": 4096,
      "tags": "ondemand",
      "rowCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7339EA8B_795A_1112_41D9_B4821535CB6C_0/f/1/{row}_{column}.jpg",
      "colCount": 4,
      "height": 2048,
      "width": 2048,
      "tags": "ondemand",
      "rowCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7339EA8B_795A_1112_41D9_B4821535CB6C_0/f/2/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "tags": "ondemand",
      "rowCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7339EA8B_795A_1112_41D9_B4821535CB6C_0/f/3/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "rowCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "top": {
    "levels": [
     {
      "url": "media/panorama_7339EA8B_795A_1112_41D9_B4821535CB6C_0/u/0/{row}_{column}.jpg",
      "colCount": 8,
      "height": 4096,
      "width": 4096,
      "tags": "ondemand",
      "rowCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7339EA8B_795A_1112_41D9_B4821535CB6C_0/u/1/{row}_{column}.jpg",
      "colCount": 4,
      "height": 2048,
      "width": 2048,
      "tags": "ondemand",
      "rowCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7339EA8B_795A_1112_41D9_B4821535CB6C_0/u/2/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "tags": "ondemand",
      "rowCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7339EA8B_795A_1112_41D9_B4821535CB6C_0/u/3/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "rowCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "right": {
    "levels": [
     {
      "url": "media/panorama_7339EA8B_795A_1112_41D9_B4821535CB6C_0/r/0/{row}_{column}.jpg",
      "colCount": 8,
      "height": 4096,
      "width": 4096,
      "tags": "ondemand",
      "rowCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7339EA8B_795A_1112_41D9_B4821535CB6C_0/r/1/{row}_{column}.jpg",
      "colCount": 4,
      "height": 2048,
      "width": 2048,
      "tags": "ondemand",
      "rowCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7339EA8B_795A_1112_41D9_B4821535CB6C_0/r/2/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "tags": "ondemand",
      "rowCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7339EA8B_795A_1112_41D9_B4821535CB6C_0/r/3/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "rowCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "back": {
    "levels": [
     {
      "url": "media/panorama_7339EA8B_795A_1112_41D9_B4821535CB6C_0/b/0/{row}_{column}.jpg",
      "colCount": 8,
      "height": 4096,
      "width": 4096,
      "tags": "ondemand",
      "rowCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7339EA8B_795A_1112_41D9_B4821535CB6C_0/b/1/{row}_{column}.jpg",
      "colCount": 4,
      "height": 2048,
      "width": 2048,
      "tags": "ondemand",
      "rowCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7339EA8B_795A_1112_41D9_B4821535CB6C_0/b/2/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "tags": "ondemand",
      "rowCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7339EA8B_795A_1112_41D9_B4821535CB6C_0/b/3/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "rowCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "thumbnailUrl": "media/panorama_7339EA8B_795A_1112_41D9_B4821535CB6C_t.jpg",
   "bottom": {
    "levels": [
     {
      "url": "media/panorama_7339EA8B_795A_1112_41D9_B4821535CB6C_0/d/0/{row}_{column}.jpg",
      "colCount": 8,
      "height": 4096,
      "width": 4096,
      "tags": "ondemand",
      "rowCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7339EA8B_795A_1112_41D9_B4821535CB6C_0/d/1/{row}_{column}.jpg",
      "colCount": 4,
      "height": 2048,
      "width": 2048,
      "tags": "ondemand",
      "rowCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7339EA8B_795A_1112_41D9_B4821535CB6C_0/d/2/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "tags": "ondemand",
      "rowCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7339EA8B_795A_1112_41D9_B4821535CB6C_0/d/3/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "rowCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "left": {
    "levels": [
     {
      "url": "media/panorama_7339EA8B_795A_1112_41D9_B4821535CB6C_0/l/0/{row}_{column}.jpg",
      "colCount": 8,
      "height": 4096,
      "width": 4096,
      "tags": "ondemand",
      "rowCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7339EA8B_795A_1112_41D9_B4821535CB6C_0/l/1/{row}_{column}.jpg",
      "colCount": 4,
      "height": 2048,
      "width": 2048,
      "tags": "ondemand",
      "rowCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7339EA8B_795A_1112_41D9_B4821535CB6C_0/l/2/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "tags": "ondemand",
      "rowCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7339EA8B_795A_1112_41D9_B4821535CB6C_0/l/3/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "rowCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "class": "CubicPanoramaFrame"
  }
 ],
 "label": "IMG_20260414_121636_00_082",
 "id": "panorama_7339EA8B_795A_1112_41D9_B4821535CB6C",
 "class": "Panorama",
 "overlays": [
  "this.overlay_89BD788C_8644_AB76_4195_4E1FB4830A3A",
  "this.overlay_96DAD402_8644_9B72_41D4_5BA2CCA6E182"
 ],
 "partial": false,
 "adjacentPanoramas": [
  {
   "backwardYaw": -31.31,
   "yaw": 167.2,
   "distance": 1,
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_732A663F_795A_1172_41DA_08FB976B5F29"
  }
 ],
 "hfov": 360,
 "pitch": 0,
 "vfov": 180,
 "thumbnailUrl": "media/panorama_7339EA8B_795A_1112_41D9_B4821535CB6C_t.jpg",
 "hfovMax": 130
},
{
 "id": "effect_FECCD7CE_EFE3_EC5A_41D9_4EB64B7FC4FE",
 "class": "FadeOutEffect",
 "duration": 1000,
 "easing": "cubic_in_out"
},
{
 "id": "effect_FEC297D0_EFE3_EC46_41EB_2F060489F5BE",
 "class": "FadeInEffect",
 "duration": 1000,
 "easing": "cubic_in_out"
},
{
 "items": [
  {
   "begin": "this.ViewerAreaLabeled_89C27C2D_8643_DF28_41CC_82E4940CEC22MapPlayer.set('movementMode', 'constrained')",
   "media": "this.map_81A7C7EC_8C9A_762A_41DA_60D98A2DDD74",
   "player": "this.ViewerAreaLabeled_89C27C2D_8643_DF28_41CC_82E4940CEC22MapPlayer",
   "class": "MapPlayListItem"
  }
 ],
 "id": "playList_E4110501_FCC9_C31B_41CC_EB8C2112243C",
 "class": "PlayList"
},
{
 "id": "effect_FEC877C4_EFE3_EC4E_41A6_F3D7B41199F9",
 "class": "FadeOutEffect",
 "duration": 1000,
 "easing": "cubic_in_out"
},
{
 "id": "effect_FECF37C4_EFE3_EC4E_41D3_DDA4A164EE2C",
 "class": "FadeOutEffect",
 "duration": 1000,
 "easing": "cubic_in_out"
},
{
 "id": "effect_FEC277D0_EFE3_EC46_41D6_6640F72CFAA7",
 "class": "FadeInEffect",
 "duration": 1000,
 "easing": "cubic_in_out"
},
{
 "id": "effect_FEC8B7C4_EFE3_EC4E_41DD_8FA205F16716",
 "class": "FadeOutEffect",
 "duration": 1000,
 "easing": "cubic_in_out"
},
{
 "initialPosition": {
  "yaw": 106.13,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "initialSequence": {
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "easing": "cubic_in",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "linear",
    "yawDelta": 323,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "cubic_out",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   }
  ],
  "class": "PanoramaCameraSequence"
 },
 "id": "camera_E74496F3_FCC9_CEFF_41D1_C562A2CFB959",
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10
},
{
 "initialPosition": {
  "yaw": -81.93,
  "class": "PanoramaCameraPosition",
  "pitch": -3.44
 },
 "initialSequence": {
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "easing": "cubic_in",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "linear",
    "yawDelta": 323,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "cubic_out",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   }
  ],
  "class": "PanoramaCameraSequence"
 },
 "id": "panorama_732C4028_795E_111F_41D2_D52E4FD149C5_camera",
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10
},
{
 "id": "effect_FECFD7C7_EFE3_EC4A_41B5_87F70CD35030",
 "class": "FadeOutEffect",
 "duration": 1000,
 "easing": "cubic_in_out"
},
{
 "id": "effect_FEC377CE_EFE3_EC5A_41DE_AD87AE86D79A",
 "class": "FadeOutEffect",
 "duration": 1000,
 "easing": "cubic_in_out"
},
{
 "id": "effect_FECEF7C7_EFE3_EC4A_41E6_26F5741A4B48",
 "class": "FadeOutEffect",
 "duration": 1000,
 "easing": "cubic_in_out"
},
{
 "hideDuration": 500,
 "rotationX": 0,
 "yaw": -86.07,
 "rotationZ": 0,
 "showEasing": "cubic_in",
 "rotationY": 0,
 "showDuration": 500,
 "popupMaxWidth": "95%",
 "popupDistance": 100,
 "class": "PopupPanoramaOverlay",
 "popupMaxHeight": "95%",
 "id": "popup_9E883B06_84F5_E1E2_41B9_DB8E7213529B",
 "image": {
  "levels": [
   {
    "url": "media/popup_9E883B06_84F5_E1E2_41B9_DB8E7213529B_0_3.png",
    "width": 1024,
    "class": "ImageResourceLevel",
    "height": 614
   }
  ],
  "class": "ImageResource"
 },
 "pitch": 28.47,
 "hideEasing": "cubic_out",
 "hfov": 10.31
},
{
 "initialPosition": {
  "yaw": -12.8,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "initialSequence": {
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "easing": "cubic_in",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "linear",
    "yawDelta": 323,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "cubic_out",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   }
  ],
  "class": "PanoramaCameraSequence"
 },
 "id": "camera_E77CE720_FCC9_CF19_41EB_4EBB47D271CE",
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10
},
{
 "id": "effect_FECCD7CB_EFE3_EC5A_41E8_3A100AC2F945",
 "class": "FadeOutEffect",
 "duration": 1000,
 "easing": "cubic_in_out"
},
{
 "frames": [
  {
   "front": {
    "levels": [
     {
      "url": "media/panorama_730DE196_795A_3333_41DD_463039028651_0/f/0/{row}_{column}.jpg",
      "colCount": 8,
      "height": 4096,
      "width": 4096,
      "tags": "ondemand",
      "rowCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_730DE196_795A_3333_41DD_463039028651_0/f/1/{row}_{column}.jpg",
      "colCount": 4,
      "height": 2048,
      "width": 2048,
      "tags": "ondemand",
      "rowCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_730DE196_795A_3333_41DD_463039028651_0/f/2/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "tags": "ondemand",
      "rowCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_730DE196_795A_3333_41DD_463039028651_0/f/3/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "rowCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "top": {
    "levels": [
     {
      "url": "media/panorama_730DE196_795A_3333_41DD_463039028651_0/u/0/{row}_{column}.jpg",
      "colCount": 8,
      "height": 4096,
      "width": 4096,
      "tags": "ondemand",
      "rowCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_730DE196_795A_3333_41DD_463039028651_0/u/1/{row}_{column}.jpg",
      "colCount": 4,
      "height": 2048,
      "width": 2048,
      "tags": "ondemand",
      "rowCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_730DE196_795A_3333_41DD_463039028651_0/u/2/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "tags": "ondemand",
      "rowCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_730DE196_795A_3333_41DD_463039028651_0/u/3/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "rowCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "right": {
    "levels": [
     {
      "url": "media/panorama_730DE196_795A_3333_41DD_463039028651_0/r/0/{row}_{column}.jpg",
      "colCount": 8,
      "height": 4096,
      "width": 4096,
      "tags": "ondemand",
      "rowCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_730DE196_795A_3333_41DD_463039028651_0/r/1/{row}_{column}.jpg",
      "colCount": 4,
      "height": 2048,
      "width": 2048,
      "tags": "ondemand",
      "rowCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_730DE196_795A_3333_41DD_463039028651_0/r/2/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "tags": "ondemand",
      "rowCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_730DE196_795A_3333_41DD_463039028651_0/r/3/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "rowCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "back": {
    "levels": [
     {
      "url": "media/panorama_730DE196_795A_3333_41DD_463039028651_0/b/0/{row}_{column}.jpg",
      "colCount": 8,
      "height": 4096,
      "width": 4096,
      "tags": "ondemand",
      "rowCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_730DE196_795A_3333_41DD_463039028651_0/b/1/{row}_{column}.jpg",
      "colCount": 4,
      "height": 2048,
      "width": 2048,
      "tags": "ondemand",
      "rowCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_730DE196_795A_3333_41DD_463039028651_0/b/2/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "tags": "ondemand",
      "rowCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_730DE196_795A_3333_41DD_463039028651_0/b/3/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "rowCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "thumbnailUrl": "media/panorama_730DE196_795A_3333_41DD_463039028651_t.jpg",
   "bottom": {
    "levels": [
     {
      "url": "media/panorama_730DE196_795A_3333_41DD_463039028651_0/d/0/{row}_{column}.jpg",
      "colCount": 8,
      "height": 4096,
      "width": 4096,
      "tags": "ondemand",
      "rowCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_730DE196_795A_3333_41DD_463039028651_0/d/1/{row}_{column}.jpg",
      "colCount": 4,
      "height": 2048,
      "width": 2048,
      "tags": "ondemand",
      "rowCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_730DE196_795A_3333_41DD_463039028651_0/d/2/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "tags": "ondemand",
      "rowCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_730DE196_795A_3333_41DD_463039028651_0/d/3/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "rowCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "left": {
    "levels": [
     {
      "url": "media/panorama_730DE196_795A_3333_41DD_463039028651_0/l/0/{row}_{column}.jpg",
      "colCount": 8,
      "height": 4096,
      "width": 4096,
      "tags": "ondemand",
      "rowCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_730DE196_795A_3333_41DD_463039028651_0/l/1/{row}_{column}.jpg",
      "colCount": 4,
      "height": 2048,
      "width": 2048,
      "tags": "ondemand",
      "rowCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_730DE196_795A_3333_41DD_463039028651_0/l/2/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "tags": "ondemand",
      "rowCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_730DE196_795A_3333_41DD_463039028651_0/l/3/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "rowCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "class": "CubicPanoramaFrame"
  }
 ],
 "label": "gerbang depan fkip",
 "mapLocations": [
  {
   "map": "this.map_81A7C7EC_8C9A_762A_41DA_60D98A2DDD74",
   "x": 7143.31,
   "angle": 189.09,
   "y": 6155.39,
   "class": "PanoramaMapLocation"
  }
 ],
 "id": "panorama_730DE196_795A_3333_41DD_463039028651",
 "class": "Panorama",
 "overlays": [
  "this.overlay_69932A6F_796A_1112_41C9_9F6D384F1E64",
  "this.overlay_9CF1643E_84FC_A022_41C2_6B0D01B302FC",
  "this.overlay_9CFC55A8_84F3_E02D_41DF_C645EECB896C",
  "this.popup_9E883B06_84F5_E1E2_41B9_DB8E7213529B",
  "this.popup_9DED682A_84F5_602D_41DB_E83E83F08020",
  "this.overlay_8530E856_88BF_80C3_41BD_7ADD1C8BAA0E"
 ],
 "partial": false,
 "adjacentPanoramas": [
  {
   "backwardYaw": 23.98,
   "yaw": 171.17,
   "distance": 1,
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_76DBDE64_7966_1116_41DE_3E095CADAC22"
  }
 ],
 "hfov": 360,
 "pitch": 0,
 "vfov": 180,
 "thumbnailUrl": "media/panorama_730DE196_795A_3333_41DD_463039028651_t.jpg",
 "hfovMax": 130
},
{
 "id": "effect_FEC337CD_EFE3_EC5E_41CC_2C73E44072C5",
 "class": "FadeOutEffect",
 "duration": 1000,
 "easing": "cubic_in_out"
},
{
 "id": "effect_FECD47C8_EFE3_EC47_41E6_1D266B4D4B35",
 "class": "FadeOutEffect",
 "duration": 1000,
 "easing": "cubic_in_out"
},
{
 "id": "effect_FECFC7C7_EFE3_EC4A_41C2_AC5D2F49105E",
 "class": "FadeOutEffect",
 "duration": 1000,
 "easing": "cubic_in_out"
},
{
 "id": "effect_FECC87CB_EFE3_EC5A_41E5_E172E41D9ECA",
 "class": "FadeOutEffect",
 "duration": 1000,
 "easing": "cubic_in_out"
},
{
 "id": "effect_FECE57C7_EFE3_EC4A_41DF_839991FC6264",
 "class": "FadeOutEffect",
 "duration": 1000,
 "easing": "cubic_in_out"
},
{
 "hideDuration": 500,
 "rotationX": 0,
 "yaw": -162.18,
 "rotationZ": 0,
 "showEasing": "cubic_in",
 "rotationY": 0,
 "showDuration": 500,
 "popupMaxWidth": "95%",
 "popupDistance": 100,
 "class": "PopupPanoramaOverlay",
 "popupMaxHeight": "95%",
 "id": "popup_FDF5FA1E_EFE6_E7FA_4188_4AD7533BC2CB",
 "image": {
  "levels": [
   {
    "url": "media/popup_FDF5FA1E_EFE6_E7FA_4188_4AD7533BC2CB_0_2.png",
    "width": 1023,
    "class": "ImageResourceLevel",
    "height": 721
   }
  ],
  "class": "ImageResource"
 },
 "pitch": 12.27,
 "hideEasing": "cubic_out",
 "hfov": 3.28
},
{
 "levels": [
  {
   "url": "media/popup_74647F32_798A_88D3_41B8_340BE1EA3095_0_0.png",
   "width": 1203,
   "class": "ImageResourceLevel",
   "height": 2939
  },
  {
   "url": "media/popup_74647F32_798A_88D3_41B8_340BE1EA3095_0_1.png",
   "width": 838,
   "class": "ImageResourceLevel",
   "height": 2048
  },
  {
   "url": "media/popup_74647F32_798A_88D3_41B8_340BE1EA3095_0_2.png",
   "width": 419,
   "class": "ImageResourceLevel",
   "height": 1024
  },
  {
   "url": "media/popup_74647F32_798A_88D3_41B8_340BE1EA3095_0_3.png",
   "width": 209,
   "class": "ImageResourceLevel",
   "height": 512
  }
 ],
 "id": "ImageResource_68BA0D5F_799B_8B52_41D4_37D218D628E6",
 "class": "ImageResource"
},
{
 "items": [
  {
   "begin": "this.ViewerAreaLabeled_89C27C2D_8643_DF28_41CC_82E4940CEC22MapPlayer.set('movementMode', 'constrained')",
   "media": "this.map_81A7C7EC_8C9A_762A_41DA_60D98A2DDD74",
   "player": "this.ViewerAreaLabeled_89C27C2D_8643_DF28_41CC_82E4940CEC22MapPlayer",
   "class": "MapPlayListItem"
  }
 ],
 "id": "playList_E4112501_FCC9_C31B_41DE_B54908D065CB",
 "class": "PlayList"
},
{
 "id": "effect_FEC397CE_EFE3_EC5A_41CC_85D25DE94920",
 "class": "FadeOutEffect",
 "duration": 1000,
 "easing": "cubic_in_out"
},
{
 "id": "effect_FECDF7CA_EFE3_EC5A_41EA_122DD8CEC79B",
 "class": "FadeOutEffect",
 "duration": 1000,
 "easing": "cubic_in_out"
},
{
 "initialPosition": {
  "yaw": -4.86,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "initialSequence": {
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "easing": "cubic_in",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "linear",
    "yawDelta": 323,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "cubic_out",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   }
  ],
  "class": "PanoramaCameraSequence"
 },
 "id": "camera_E75276DC_FCC9_C129_41D0_EB3166FEA1B2",
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10
},
{
 "items": [
  "this.PanoramaPlayListItem_E41EF501_FCC9_C31B_41E8_79DE8361AE22",
  "this.PanoramaPlayListItem_E41E2503_FCC9_C31F_41D3_8B9660FBA5FE",
  "this.PanoramaPlayListItem_E41FB503_FCC9_C31E_41DD_B0D976E082B7",
  "this.PanoramaPlayListItem_E41FF504_FCC9_C319_41E4_CA6B50663998",
  "this.PanoramaPlayListItem_E41F2504_FCC9_C319_41E1_79A5AF2467E7",
  "this.PanoramaPlayListItem_E41C9506_FCC9_C319_41DE_D1431C2C1672",
  "this.PanoramaPlayListItem_E41CC506_FCC9_C319_4162_E802CFCBBE62",
  "this.PanoramaPlayListItem_E41C3506_FCC9_C319_41DF_7892FA2AEE51",
  {
   "media": "this.panorama_7337AB58_795E_173E_41D0_979CD2C06DC4",
   "end": "this.setComponentVisibility(this.Image_D840D102_D75C_687D_41E2_5A69FB769B4F, false, -1, this.effect_FECD37CA_EFE3_EC5A_41D8_1C736CBA3929, 'hideEffect', false); this.setComponentVisibility(this.Image_E26445DD_EFE6_AC7E_41DE_E8DA37C7CAEA, false, -1, this.effect_FECDF7CA_EFE3_EC5A_41EA_122DD8CEC79B, 'hideEffect', false); this.setComponentVisibility(this.Image_E287C216_EFE5_A7CA_41C9_5682F1474932, false, -1, this.effect_FECD97CB_EFE3_EC5A_41C6_1EA4167B83D5, 'hideEffect', false); this.setComponentVisibility(this.Image_E375B086_EFE3_A4CA_41E5_CBB39B1E10A0, false, -1, this.effect_FECC47CB_EFE3_EC5A_41BD_44C65694AE70, 'hideEffect', false)",
   "start": "this.keepComponentVisibility(this.Image_D840D102_D75C_687D_41E2_5A69FB769B4F, true); this.keepComponentVisibility(this.Image_E26445DD_EFE6_AC7E_41DE_E8DA37C7CAEA, true); this.keepComponentVisibility(this.Image_E287C216_EFE5_A7CA_41C9_5682F1474932, true); this.keepComponentVisibility(this.Image_E375B086_EFE3_A4CA_41E5_CBB39B1E10A0, true)",
   "camera": "this.panorama_7337AB58_795E_173E_41D0_979CD2C06DC4_camera",
   "begin": "this.setEndToItemIndex(this.mainPlayList, 8, 9); this.keepComponentVisibility(this.Image_D840D102_D75C_687D_41E2_5A69FB769B4F, false); this.setComponentVisibility(this.Image_D840D102_D75C_687D_41E2_5A69FB769B4F, false, -1, this.effect_FECD07CA_EFE3_EC5A_41E0_513B7BACF3A2, 'hideEffect', false); this.keepComponentVisibility(this.Image_E26445DD_EFE6_AC7E_41DE_E8DA37C7CAEA, false); this.setComponentVisibility(this.Image_E26445DD_EFE6_AC7E_41DE_E8DA37C7CAEA, false, -1, this.effect_FECD27CA_EFE3_EC5A_41DB_B85C03989169, 'hideEffect', false); this.keepComponentVisibility(this.Image_E287C216_EFE5_A7CA_41C9_5682F1474932, false); this.setComponentVisibility(this.Image_E287C216_EFE5_A7CA_41C9_5682F1474932, true, -1, this.effect_FECDE7CB_EFE3_EC5A_417A_0D184A6EFF08, 'showEffect', false); this.keepComponentVisibility(this.Image_E375B086_EFE3_A4CA_41E5_CBB39B1E10A0, false); this.setComponentVisibility(this.Image_E375B086_EFE3_A4CA_41E5_CBB39B1E10A0, false, -1, this.effect_FECD87CB_EFE3_EC5A_41D7_7484C1FB54EE, 'hideEffect', false)",
   "player": "this.MainViewerPanoramaPlayer",
   "class": "PanoramaPlayListItem"
  },
  {
   "media": "this.panorama_7334C51E_795E_1332_41D3_A11F441094B5",
   "end": "this.setComponentVisibility(this.Image_D840D102_D75C_687D_41E2_5A69FB769B4F, false, -1, this.effect_FECC17CB_EFE3_EC5A_41AB_8A7C51F8097D, 'hideEffect', false); this.setComponentVisibility(this.Image_E26445DD_EFE6_AC7E_41DE_E8DA37C7CAEA, false, -1, this.effect_FECCD7CB_EFE3_EC5A_41E8_3A100AC2F945, 'hideEffect', false); this.setComponentVisibility(this.Image_E287C216_EFE5_A7CA_41C9_5682F1474932, false, -1, this.effect_FECC87CB_EFE3_EC5A_41E5_E172E41D9ECA, 'hideEffect', false); this.setComponentVisibility(this.Image_E375B086_EFE3_A4CA_41E5_CBB39B1E10A0, false, -1, this.effect_FEC357CB_EFE3_EC5A_4191_0F54B7826D70, 'hideEffect', false)",
   "start": "this.keepComponentVisibility(this.Image_D840D102_D75C_687D_41E2_5A69FB769B4F, true); this.keepComponentVisibility(this.Image_E26445DD_EFE6_AC7E_41DE_E8DA37C7CAEA, true); this.keepComponentVisibility(this.Image_E287C216_EFE5_A7CA_41C9_5682F1474932, true); this.keepComponentVisibility(this.Image_E375B086_EFE3_A4CA_41E5_CBB39B1E10A0, true)",
   "camera": "this.panorama_7334C51E_795E_1332_41D3_A11F441094B5_camera",
   "begin": "this.setEndToItemIndex(this.mainPlayList, 9, 10); this.keepComponentVisibility(this.Image_D840D102_D75C_687D_41E2_5A69FB769B4F, false); this.setComponentVisibility(this.Image_D840D102_D75C_687D_41E2_5A69FB769B4F, false, -1, this.effect_FECC67CB_EFE3_EC5A_41E3_DFFEB8C64D17, 'hideEffect', false); this.keepComponentVisibility(this.Image_E26445DD_EFE6_AC7E_41DE_E8DA37C7CAEA, false); this.setComponentVisibility(this.Image_E26445DD_EFE6_AC7E_41DE_E8DA37C7CAEA, false, -1, this.effect_FECC07CB_EFE3_EC5A_41E5_DB147D9A43FB, 'hideEffect', false); this.keepComponentVisibility(this.Image_E287C216_EFE5_A7CA_41C9_5682F1474932, false); this.setComponentVisibility(this.Image_E287C216_EFE5_A7CA_41C9_5682F1474932, true, -1, this.effect_FECCF7CB_EFE3_EC5A_41E6_71C335C578EB, 'showEffect', false); this.keepComponentVisibility(this.Image_E375B086_EFE3_A4CA_41E5_CBB39B1E10A0, false); this.setComponentVisibility(this.Image_E375B086_EFE3_A4CA_41E5_CBB39B1E10A0, false, -1, this.effect_FECCB7CB_EFE3_EC5A_41E5_CC6FA31505A4, 'hideEffect', false)",
   "player": "this.MainViewerPanoramaPlayer",
   "class": "PanoramaPlayListItem"
  },
  "this.PanoramaPlayListItem_E41DF507_FCC9_C327_41EF_123DA5B0B3E2",
  {
   "media": "this.panorama_732A663F_795A_1172_41DA_08FB976B5F29",
   "end": "this.setComponentVisibility(this.Image_D840D102_D75C_687D_41E2_5A69FB769B4F, false, -1, this.effect_FECCC7CE_EFE3_EC5A_41DA_28F4DB1D9189, 'hideEffect', false); this.setComponentVisibility(this.Image_E26445DD_EFE6_AC7E_41DE_E8DA37C7CAEA, false, -1, this.effect_FECCB7CE_EFE3_EC5A_41CF_F8A3035AF8FA, 'hideEffect', false); this.setComponentVisibility(this.Image_E287C216_EFE5_A7CA_41C9_5682F1474932, false, -1, this.effect_FEC377CE_EFE3_EC5A_41DE_AD87AE86D79A, 'hideEffect', false); this.setComponentVisibility(this.Image_E375B086_EFE3_A4CA_41E5_CBB39B1E10A0, false, -1, this.effect_FEC337CE_EFE3_EC5A_41D7_227D988CADC6, 'hideEffect', false)",
   "start": "this.keepComponentVisibility(this.Image_D840D102_D75C_687D_41E2_5A69FB769B4F, true); this.keepComponentVisibility(this.Image_E26445DD_EFE6_AC7E_41DE_E8DA37C7CAEA, true); this.keepComponentVisibility(this.Image_E287C216_EFE5_A7CA_41C9_5682F1474932, true); this.keepComponentVisibility(this.Image_E375B086_EFE3_A4CA_41E5_CBB39B1E10A0, true)",
   "camera": "this.panorama_732A663F_795A_1172_41DA_08FB976B5F29_camera",
   "begin": "this.setEndToItemIndex(this.mainPlayList, 11, 12); this.keepComponentVisibility(this.Image_D840D102_D75C_687D_41E2_5A69FB769B4F, false); this.setComponentVisibility(this.Image_D840D102_D75C_687D_41E2_5A69FB769B4F, false, -1, this.effect_FECCD7CE_EFE3_EC5A_41D9_4EB64B7FC4FE, 'hideEffect', false); this.keepComponentVisibility(this.Image_E26445DD_EFE6_AC7E_41DE_E8DA37C7CAEA, false); this.setComponentVisibility(this.Image_E26445DD_EFE6_AC7E_41DE_E8DA37C7CAEA, false, -1, this.effect_FECCF7CE_EFE3_EC5A_41DB_489F36BD4743, 'hideEffect', false); this.keepComponentVisibility(this.Image_E287C216_EFE5_A7CA_41C9_5682F1474932, false); this.setComponentVisibility(this.Image_E287C216_EFE5_A7CA_41C9_5682F1474932, false, -1, this.effect_FEC357CE_EFE3_EC5A_41EA_BC4D0DD9A39C, 'hideEffect', false); this.keepComponentVisibility(this.Image_E375B086_EFE3_A4CA_41E5_CBB39B1E10A0, false); this.setComponentVisibility(this.Image_E375B086_EFE3_A4CA_41E5_CBB39B1E10A0, true, -1, this.effect_FEC367CE_EFE3_EC5A_41DE_58604B734AAB, 'showEffect', false)",
   "player": "this.MainViewerPanoramaPlayer",
   "class": "PanoramaPlayListItem"
  },
  {
   "media": "this.panorama_733B1881_795A_310E_41D0_71EE0B4E7C7D",
   "end": "this.setComponentVisibility(this.Image_D840D102_D75C_687D_41E2_5A69FB769B4F, false, -1, this.effect_FEC3E7CE_EFE3_EC5A_41E6_DAC58D78A261, 'hideEffect', false); this.setComponentVisibility(this.Image_E26445DD_EFE6_AC7E_41DE_E8DA37C7CAEA, false, -1, this.effect_FEC387CE_EFE3_EC5A_41E5_8B11D1B23D55, 'hideEffect', false); this.setComponentVisibility(this.Image_E287C216_EFE5_A7CA_41C9_5682F1474932, false, -1, this.effect_FEC247D0_EFE3_EC46_41E8_7BEA776AE1E2, 'hideEffect', false); this.setComponentVisibility(this.Image_E375B086_EFE3_A4CA_41E5_CBB39B1E10A0, false, -1, this.effect_FEC207D0_EFE3_EC46_41E1_3DB6A09260FD, 'hideEffect', false)",
   "start": "this.keepComponentVisibility(this.Image_D840D102_D75C_687D_41E2_5A69FB769B4F, true); this.keepComponentVisibility(this.Image_E26445DD_EFE6_AC7E_41DE_E8DA37C7CAEA, true); this.keepComponentVisibility(this.Image_E287C216_EFE5_A7CA_41C9_5682F1474932, true); this.keepComponentVisibility(this.Image_E375B086_EFE3_A4CA_41E5_CBB39B1E10A0, true)",
   "camera": "this.panorama_733B1881_795A_310E_41D0_71EE0B4E7C7D_camera",
   "begin": "this.setEndToItemIndex(this.mainPlayList, 12, 13); this.keepComponentVisibility(this.Image_D840D102_D75C_687D_41E2_5A69FB769B4F, false); this.setComponentVisibility(this.Image_D840D102_D75C_687D_41E2_5A69FB769B4F, false, -1, this.effect_FEC3F7CE_EFE3_EC5A_41DE_8475A1E8DE14, 'hideEffect', false); this.keepComponentVisibility(this.Image_E26445DD_EFE6_AC7E_41DE_E8DA37C7CAEA, false); this.setComponentVisibility(this.Image_E26445DD_EFE6_AC7E_41DE_E8DA37C7CAEA, false, -1, this.effect_FEC397CE_EFE3_EC5A_41CC_85D25DE94920, 'hideEffect', false); this.keepComponentVisibility(this.Image_E287C216_EFE5_A7CA_41C9_5682F1474932, false); this.setComponentVisibility(this.Image_E287C216_EFE5_A7CA_41C9_5682F1474932, false, -1, this.effect_FEC3A7CE_EFE3_EC5A_41E7_4264FF9E66DC, 'hideEffect', false); this.keepComponentVisibility(this.Image_E375B086_EFE3_A4CA_41E5_CBB39B1E10A0, false); this.setComponentVisibility(this.Image_E375B086_EFE3_A4CA_41E5_CBB39B1E10A0, true, -1, this.effect_FEC277D0_EFE3_EC46_41D6_6640F72CFAA7, 'showEffect', false)",
   "player": "this.MainViewerPanoramaPlayer",
   "class": "PanoramaPlayListItem"
  },
  {
   "media": "this.panorama_7339EA8B_795A_1112_41D9_B4821535CB6C",
   "end": "this.setComponentVisibility(this.Image_D840D102_D75C_687D_41E2_5A69FB769B4F, false, -1, this.effect_FEC2E7D0_EFE3_EC46_41DC_245CC485653A, 'hideEffect', false); this.setComponentVisibility(this.Image_E26445DD_EFE6_AC7E_41DE_E8DA37C7CAEA, false, -1, this.effect_FEC307D0_EFE3_EC46_41E5_9ADFA3A82EA6, 'hideEffect', false); this.setComponentVisibility(this.Image_E287C216_EFE5_A7CA_41C9_5682F1474932, false, -1, this.effect_FEC3C7D0_EFE3_EC46_41D5_80A704F090B2, 'hideEffect', false); this.setComponentVisibility(this.Image_E375B086_EFE3_A4CA_41E5_CBB39B1E10A0, false, -1, this.effect_FEC3E7D0_EFE3_EC46_41B9_9B7818F62CD8, 'hideEffect', false); this.trigger('tourEnded')",
   "start": "this.keepComponentVisibility(this.Image_D840D102_D75C_687D_41E2_5A69FB769B4F, true); this.keepComponentVisibility(this.Image_E26445DD_EFE6_AC7E_41DE_E8DA37C7CAEA, true); this.keepComponentVisibility(this.Image_E287C216_EFE5_A7CA_41C9_5682F1474932, true); this.keepComponentVisibility(this.Image_E375B086_EFE3_A4CA_41E5_CBB39B1E10A0, true)",
   "camera": "this.panorama_7339EA8B_795A_1112_41D9_B4821535CB6C_camera",
   "begin": "this.setEndToItemIndex(this.mainPlayList, 13, 0); this.keepComponentVisibility(this.Image_D840D102_D75C_687D_41E2_5A69FB769B4F, false); this.setComponentVisibility(this.Image_D840D102_D75C_687D_41E2_5A69FB769B4F, false, -1, this.effect_FEC2C7D0_EFE3_EC46_41E3_6267532A3302, 'hideEffect', false); this.keepComponentVisibility(this.Image_E26445DD_EFE6_AC7E_41DE_E8DA37C7CAEA, false); this.setComponentVisibility(this.Image_E26445DD_EFE6_AC7E_41DE_E8DA37C7CAEA, true, -1, this.effect_FEC297D0_EFE3_EC46_41EB_2F060489F5BE, 'showEffect', false); this.keepComponentVisibility(this.Image_E287C216_EFE5_A7CA_41C9_5682F1474932, false); this.setComponentVisibility(this.Image_E287C216_EFE5_A7CA_41C9_5682F1474932, false, -1, this.effect_FEC327D0_EFE3_EC46_41BB_2CD06814E483, 'hideEffect', false); this.keepComponentVisibility(this.Image_E375B086_EFE3_A4CA_41E5_CBB39B1E10A0, false); this.setComponentVisibility(this.Image_E375B086_EFE3_A4CA_41E5_CBB39B1E10A0, false, -1, this.effect_FEC3F7D0_EFE3_EC46_41C1_295F0D85430C, 'hideEffect', false)",
   "player": "this.MainViewerPanoramaPlayer",
   "class": "PanoramaPlayListItem"
  }
 ],
 "id": "mainPlayList",
 "class": "PlayList"
},
{
 "id": "effect_FECF57C2_EFE3_EC4A_41CF_DB474A3D2E0B",
 "class": "FadeOutEffect",
 "duration": 1000,
 "easing": "cubic_in_out"
},
{
 "hideDuration": 500,
 "rotationX": 0,
 "yaw": -61.06,
 "rotationZ": 0,
 "showEasing": "cubic_in",
 "rotationY": 0,
 "showDuration": 500,
 "popupMaxWidth": "95%",
 "popupDistance": 100,
 "class": "PopupPanoramaOverlay",
 "popupMaxHeight": "95%",
 "id": "popup_E9872091_FCD9_413B_41BD_0CEF9DF56B4F",
 "image": {
  "levels": [
   {
    "url": "media/popup_E9872091_FCD9_413B_41BD_0CEF9DF56B4F_0_1.jpg",
    "width": 723,
    "class": "ImageResourceLevel",
    "height": 1024
   }
  ],
  "class": "ImageResource"
 },
 "pitch": -14.45,
 "hideEasing": "cubic_out",
 "hfov": 2.46
},
{
 "id": "effect_FEC247D0_EFE3_EC46_41E8_7BEA776AE1E2",
 "class": "FadeOutEffect",
 "duration": 1000,
 "easing": "cubic_in_out"
},
{
 "id": "effect_FECC57CD_EFE3_EC5E_41D5_E3848E4DAF40",
 "class": "FadeOutEffect",
 "duration": 1000,
 "easing": "cubic_in_out"
},
{
 "id": "effect_FEC3F7D0_EFE3_EC46_41C1_295F0D85430C",
 "class": "FadeOutEffect",
 "duration": 1000,
 "easing": "cubic_in_out"
},
{
 "items": [
  {
   "begin": "this.MainViewerMapPlayer.set('movementMode', 'constrained')",
   "media": "this.map_968B4330_867E_E938_41D3_3E0E0053A7B8",
   "player": "this.MainViewerMapPlayer",
   "class": "MapPlayListItem"
  }
 ],
 "id": "playList_E4111501_FCC9_C31B_41D1_38564713925A",
 "class": "PlayList"
},
{
 "id": "effect_FECD97C8_EFE3_EC47_41AC_8C18F56EAC28",
 "class": "FadeOutEffect",
 "duration": 1000,
 "easing": "cubic_in_out"
},
{
 "initialPosition": {
  "yaw": -70.24,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "initialSequence": {
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "easing": "cubic_in",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "linear",
    "yawDelta": 323,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "cubic_out",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   }
  ],
  "class": "PanoramaCameraSequence"
 },
 "id": "camera_E79F6668_FCC9_C1E9_41D2_D8FFED0F98F0",
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10
},
{
 "id": "effect_FEC857C2_EFE3_EC48_41CF_5101AD6E9F18",
 "class": "FadeOutEffect",
 "duration": 1000,
 "easing": "cubic_in_out"
},
{
 "levels": [
  {
   "url": "media/popup_9DED682A_84F5_602D_41DB_E83E83F08020_0_0.png",
   "width": 3490,
   "class": "ImageResourceLevel",
   "height": 2909
  },
  {
   "url": "media/popup_9DED682A_84F5_602D_41DB_E83E83F08020_0_1.png",
   "width": 2047,
   "class": "ImageResourceLevel",
   "height": 1707
  },
  {
   "url": "media/popup_9DED682A_84F5_602D_41DB_E83E83F08020_0_2.png",
   "width": 1023,
   "class": "ImageResourceLevel",
   "height": 853
  },
  {
   "url": "media/popup_9DED682A_84F5_602D_41DB_E83E83F08020_0_3.png",
   "width": 511,
   "class": "ImageResourceLevel",
   "height": 426
  }
 ],
 "id": "ImageResource_9E7C08FC_84F7_6026_41D0_7EB56A141B4E",
 "class": "ImageResource"
},
{
 "id": "effect_FEC337CE_EFE3_EC5A_41D7_227D988CADC6",
 "class": "FadeOutEffect",
 "duration": 1000,
 "easing": "cubic_in_out"
},
{
 "initialPosition": {
  "yaw": 0,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "initialSequence": {
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "easing": "cubic_in",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "linear",
    "yawDelta": 323,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "cubic_out",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   }
  ],
  "class": "PanoramaCameraSequence"
 },
 "id": "panorama_733B1881_795A_310E_41D0_71EE0B4E7C7D_camera",
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10
},
{
 "id": "effect_FECFC7C5_EFE3_EC4E_41E4_C1CA69B32479",
 "class": "FadeOutEffect",
 "duration": 1000,
 "easing": "cubic_in_out"
},
{
 "id": "effect_FECE87CA_EFE3_EC5A_41E5_3F2B89713721",
 "class": "FadeInEffect",
 "duration": 1000,
 "easing": "cubic_in_out"
},
{
 "initialPosition": {
  "yaw": 157.6,
  "class": "PanoramaCameraPosition",
  "pitch": -2.81
 },
 "initialSequence": {
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "easing": "cubic_in",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "linear",
    "yawDelta": 323,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "cubic_out",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   }
  ],
  "class": "PanoramaCameraSequence"
 },
 "id": "panorama_732897FE_795A_1EF2_41D2_232B328B8366_camera",
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10
},
{
 "id": "effect_FECD27C8_EFE3_EC47_41E6_32A4E8155C7B",
 "class": "FadeOutEffect",
 "duration": 1000,
 "easing": "cubic_in_out"
},
{
 "id": "effect_FEC877C1_EFE3_EC46_41DA_865A1ED01357",
 "class": "FadeInEffect",
 "duration": 1000,
 "easing": "cubic_in_out"
},
{
 "id": "effect_FECDA7C8_EFE3_EC47_41E1_00D785C49512",
 "class": "FadeOutEffect",
 "duration": 1000,
 "easing": "cubic_in_out"
},
{
 "levels": [
  {
   "url": "media/popup_9E883B06_84F5_E1E2_41B9_DB8E7213529B_0_0.png",
   "width": 5000,
   "class": "ImageResourceLevel",
   "height": 3000
  },
  {
   "url": "media/popup_9E883B06_84F5_E1E2_41B9_DB8E7213529B_0_1.png",
   "width": 4096,
   "class": "ImageResourceLevel",
   "height": 2457
  },
  {
   "url": "media/popup_9E883B06_84F5_E1E2_41B9_DB8E7213529B_0_2.png",
   "width": 2048,
   "class": "ImageResourceLevel",
   "height": 1228
  },
  {
   "url": "media/popup_9E883B06_84F5_E1E2_41B9_DB8E7213529B_0_3.png",
   "width": 1024,
   "class": "ImageResourceLevel",
   "height": 614
  },
  {
   "url": "media/popup_9E883B06_84F5_E1E2_41B9_DB8E7213529B_0_4.png",
   "width": 512,
   "class": "ImageResourceLevel",
   "height": 307
  }
 ],
 "id": "ImageResource_9E7EC8FA_84F7_6022_41E0_59ED03396337",
 "class": "ImageResource"
},
{
 "frames": [
  {
   "front": {
    "levels": [
     {
      "url": "media/panorama_7337AB58_795E_173E_41D0_979CD2C06DC4_0/f/0/{row}_{column}.jpg",
      "colCount": 8,
      "height": 4096,
      "width": 4096,
      "tags": "ondemand",
      "rowCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7337AB58_795E_173E_41D0_979CD2C06DC4_0/f/1/{row}_{column}.jpg",
      "colCount": 4,
      "height": 2048,
      "width": 2048,
      "tags": "ondemand",
      "rowCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7337AB58_795E_173E_41D0_979CD2C06DC4_0/f/2/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "tags": "ondemand",
      "rowCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7337AB58_795E_173E_41D0_979CD2C06DC4_0/f/3/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "rowCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "top": {
    "levels": [
     {
      "url": "media/panorama_7337AB58_795E_173E_41D0_979CD2C06DC4_0/u/0/{row}_{column}.jpg",
      "colCount": 8,
      "height": 4096,
      "width": 4096,
      "tags": "ondemand",
      "rowCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7337AB58_795E_173E_41D0_979CD2C06DC4_0/u/1/{row}_{column}.jpg",
      "colCount": 4,
      "height": 2048,
      "width": 2048,
      "tags": "ondemand",
      "rowCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7337AB58_795E_173E_41D0_979CD2C06DC4_0/u/2/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "tags": "ondemand",
      "rowCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7337AB58_795E_173E_41D0_979CD2C06DC4_0/u/3/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "rowCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "right": {
    "levels": [
     {
      "url": "media/panorama_7337AB58_795E_173E_41D0_979CD2C06DC4_0/r/0/{row}_{column}.jpg",
      "colCount": 8,
      "height": 4096,
      "width": 4096,
      "tags": "ondemand",
      "rowCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7337AB58_795E_173E_41D0_979CD2C06DC4_0/r/1/{row}_{column}.jpg",
      "colCount": 4,
      "height": 2048,
      "width": 2048,
      "tags": "ondemand",
      "rowCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7337AB58_795E_173E_41D0_979CD2C06DC4_0/r/2/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "tags": "ondemand",
      "rowCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7337AB58_795E_173E_41D0_979CD2C06DC4_0/r/3/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "rowCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "back": {
    "levels": [
     {
      "url": "media/panorama_7337AB58_795E_173E_41D0_979CD2C06DC4_0/b/0/{row}_{column}.jpg",
      "colCount": 8,
      "height": 4096,
      "width": 4096,
      "tags": "ondemand",
      "rowCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7337AB58_795E_173E_41D0_979CD2C06DC4_0/b/1/{row}_{column}.jpg",
      "colCount": 4,
      "height": 2048,
      "width": 2048,
      "tags": "ondemand",
      "rowCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7337AB58_795E_173E_41D0_979CD2C06DC4_0/b/2/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "tags": "ondemand",
      "rowCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7337AB58_795E_173E_41D0_979CD2C06DC4_0/b/3/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "rowCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "thumbnailUrl": "media/panorama_7337AB58_795E_173E_41D0_979CD2C06DC4_t.jpg",
   "bottom": {
    "levels": [
     {
      "url": "media/panorama_7337AB58_795E_173E_41D0_979CD2C06DC4_0/d/0/{row}_{column}.jpg",
      "colCount": 8,
      "height": 4096,
      "width": 4096,
      "tags": "ondemand",
      "rowCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7337AB58_795E_173E_41D0_979CD2C06DC4_0/d/1/{row}_{column}.jpg",
      "colCount": 4,
      "height": 2048,
      "width": 2048,
      "tags": "ondemand",
      "rowCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7337AB58_795E_173E_41D0_979CD2C06DC4_0/d/2/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "tags": "ondemand",
      "rowCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7337AB58_795E_173E_41D0_979CD2C06DC4_0/d/3/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "rowCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "left": {
    "levels": [
     {
      "url": "media/panorama_7337AB58_795E_173E_41D0_979CD2C06DC4_0/l/0/{row}_{column}.jpg",
      "colCount": 8,
      "height": 4096,
      "width": 4096,
      "tags": "ondemand",
      "rowCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7337AB58_795E_173E_41D0_979CD2C06DC4_0/l/1/{row}_{column}.jpg",
      "colCount": 4,
      "height": 2048,
      "width": 2048,
      "tags": "ondemand",
      "rowCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7337AB58_795E_173E_41D0_979CD2C06DC4_0/l/2/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "tags": "ondemand",
      "rowCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7337AB58_795E_173E_41D0_979CD2C06DC4_0/l/3/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "rowCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "class": "CubicPanoramaFrame"
  }
 ],
 "label": "Jalan masuk 7",
 "id": "panorama_7337AB58_795E_173E_41D0_979CD2C06DC4",
 "class": "Panorama",
 "overlays": [
  "this.overlay_683C2011_7967_F10E_41DB_64D0D456C23A",
  "this.overlay_6BAA75D6_7966_3333_4175_3ACF70D7C37A",
  "this.overlay_932B97D5_8642_6978_41C9_F823D61BA3D2",
  "this.overlay_93B8BEC8_8642_DB68_41D1_3E39C7C3A04C"
 ],
 "partial": false,
 "adjacentPanoramas": [
  {
   "backwardYaw": -11.67,
   "yaw": -113.93,
   "distance": 1,
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_733590C3_795E_F112_41B8_CB3EED805644"
  },
  {
   "backwardYaw": 6.64,
   "yaw": 156.13,
   "distance": 1,
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_7334C51E_795E_1332_41D3_A11F441094B5"
  }
 ],
 "hfov": 360,
 "pitch": 0,
 "vfov": 180,
 "thumbnailUrl": "media/panorama_7337AB58_795E_173E_41D0_979CD2C06DC4_t.jpg",
 "hfovMax": 130
},
{
 "id": "effect_FECDE7CB_EFE3_EC5A_417A_0D184A6EFF08",
 "class": "FadeInEffect",
 "duration": 1000,
 "easing": "cubic_in_out"
},
{
 "id": "effect_FEC3F7CE_EFE3_EC5A_41DE_8475A1E8DE14",
 "class": "FadeOutEffect",
 "duration": 1000,
 "easing": "cubic_in_out"
},
{
 "id": "effect_FEC327D0_EFE3_EC46_41BB_2CD06814E483",
 "class": "FadeOutEffect",
 "duration": 1000,
 "easing": "cubic_in_out"
},
{
 "id": "effect_FECC37CE_EFE3_EC5A_41E2_76E36AD46288",
 "class": "FadeOutEffect",
 "duration": 1000,
 "easing": "cubic_in_out"
},
{
 "id": "effect_FECEE7C5_EFE3_EC4E_41D7_AFD29D5B1D6F",
 "class": "FadeOutEffect",
 "duration": 1000,
 "easing": "cubic_in_out"
},
{
 "id": "effect_FEC3A7CE_EFE3_EC5A_41E7_4264FF9E66DC",
 "class": "FadeOutEffect",
 "duration": 1000,
 "easing": "cubic_in_out"
},
{
 "buttonToggleHotspots": "this.IconButton_995DE95F_88CD_80C1_41D2_8B3FD074CB70",
 "buttonToggleGyroscope": "this.IconButton_995DC95F_88CD_80C1_41CE_FCF394C7ED30",
 "mouseControlMode": "drag_acceleration",
 "touchControlMode": "drag_rotation",
 "viewerArea": "this.MainViewer",
 "gyroscopeVerticalDraggingEnabled": true,
 "id": "MainViewerPanoramaPlayer",
 "buttonCardboardView": "this.IconButton_995DD95F_88CD_80C1_41BD_4F7B73F1B09D",
 "class": "PanoramaPlayer",
 "displayPlaybackBar": true
},
{
 "id": "effect_FECDF7C8_EFE3_EC47_41CA_1EABD002AACA",
 "class": "FadeOutEffect",
 "duration": 1000,
 "easing": "cubic_in_out"
},
{
 "id": "effect_FECC07CB_EFE3_EC5A_41E5_DB147D9A43FB",
 "class": "FadeOutEffect",
 "duration": 1000,
 "easing": "cubic_in_out"
},
{
 "levels": [
  {
   "url": "media/popup_76843F65_798E_8771_41BB_82610C86C03A_0_0.png",
   "width": 7446,
   "class": "ImageResourceLevel",
   "height": 18366
  },
  {
   "url": "media/popup_76843F65_798E_8771_41BB_82610C86C03A_0_1.png",
   "width": 6642,
   "class": "ImageResourceLevel",
   "height": 16384
  },
  {
   "url": "media/popup_76843F65_798E_8771_41BB_82610C86C03A_0_2.png",
   "width": 3321,
   "class": "ImageResourceLevel",
   "height": 8192
  },
  {
   "url": "media/popup_76843F65_798E_8771_41BB_82610C86C03A_0_3.png",
   "width": 1660,
   "class": "ImageResourceLevel",
   "height": 4096
  },
  {
   "url": "media/popup_76843F65_798E_8771_41BB_82610C86C03A_0_4.png",
   "width": 830,
   "class": "ImageResourceLevel",
   "height": 2048
  },
  {
   "url": "media/popup_76843F65_798E_8771_41BB_82610C86C03A_0_5.png",
   "width": 415,
   "class": "ImageResourceLevel",
   "height": 1024
  },
  {
   "url": "media/popup_76843F65_798E_8771_41BB_82610C86C03A_0_6.png",
   "width": 207,
   "class": "ImageResourceLevel",
   "height": 512
  }
 ],
 "id": "ImageResource_68A3FD68_799B_8B7E_41C2_259FAA6BAC64",
 "class": "ImageResource"
},
{
 "id": "effect_FECF07C4_EFE3_EC4E_41E1_696B08C9CCEE",
 "class": "FadeOutEffect",
 "duration": 1000,
 "easing": "cubic_in_out"
},
{
 "frames": [
  {
   "front": {
    "levels": [
     {
      "url": "media/panorama_733B1881_795A_310E_41D0_71EE0B4E7C7D_0/f/0/{row}_{column}.jpg",
      "colCount": 8,
      "height": 4096,
      "width": 4096,
      "tags": "ondemand",
      "rowCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_733B1881_795A_310E_41D0_71EE0B4E7C7D_0/f/1/{row}_{column}.jpg",
      "colCount": 4,
      "height": 2048,
      "width": 2048,
      "tags": "ondemand",
      "rowCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_733B1881_795A_310E_41D0_71EE0B4E7C7D_0/f/2/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "tags": "ondemand",
      "rowCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_733B1881_795A_310E_41D0_71EE0B4E7C7D_0/f/3/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "rowCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "top": {
    "levels": [
     {
      "url": "media/panorama_733B1881_795A_310E_41D0_71EE0B4E7C7D_0/u/0/{row}_{column}.jpg",
      "colCount": 8,
      "height": 4096,
      "width": 4096,
      "tags": "ondemand",
      "rowCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_733B1881_795A_310E_41D0_71EE0B4E7C7D_0/u/1/{row}_{column}.jpg",
      "colCount": 4,
      "height": 2048,
      "width": 2048,
      "tags": "ondemand",
      "rowCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_733B1881_795A_310E_41D0_71EE0B4E7C7D_0/u/2/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "tags": "ondemand",
      "rowCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_733B1881_795A_310E_41D0_71EE0B4E7C7D_0/u/3/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "rowCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "right": {
    "levels": [
     {
      "url": "media/panorama_733B1881_795A_310E_41D0_71EE0B4E7C7D_0/r/0/{row}_{column}.jpg",
      "colCount": 8,
      "height": 4096,
      "width": 4096,
      "tags": "ondemand",
      "rowCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_733B1881_795A_310E_41D0_71EE0B4E7C7D_0/r/1/{row}_{column}.jpg",
      "colCount": 4,
      "height": 2048,
      "width": 2048,
      "tags": "ondemand",
      "rowCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_733B1881_795A_310E_41D0_71EE0B4E7C7D_0/r/2/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "tags": "ondemand",
      "rowCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_733B1881_795A_310E_41D0_71EE0B4E7C7D_0/r/3/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "rowCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "back": {
    "levels": [
     {
      "url": "media/panorama_733B1881_795A_310E_41D0_71EE0B4E7C7D_0/b/0/{row}_{column}.jpg",
      "colCount": 8,
      "height": 4096,
      "width": 4096,
      "tags": "ondemand",
      "rowCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_733B1881_795A_310E_41D0_71EE0B4E7C7D_0/b/1/{row}_{column}.jpg",
      "colCount": 4,
      "height": 2048,
      "width": 2048,
      "tags": "ondemand",
      "rowCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_733B1881_795A_310E_41D0_71EE0B4E7C7D_0/b/2/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "tags": "ondemand",
      "rowCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_733B1881_795A_310E_41D0_71EE0B4E7C7D_0/b/3/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "rowCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "thumbnailUrl": "media/panorama_733B1881_795A_310E_41D0_71EE0B4E7C7D_t.jpg",
   "bottom": {
    "levels": [
     {
      "url": "media/panorama_733B1881_795A_310E_41D0_71EE0B4E7C7D_0/d/0/{row}_{column}.jpg",
      "colCount": 8,
      "height": 4096,
      "width": 4096,
      "tags": "ondemand",
      "rowCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_733B1881_795A_310E_41D0_71EE0B4E7C7D_0/d/1/{row}_{column}.jpg",
      "colCount": 4,
      "height": 2048,
      "width": 2048,
      "tags": "ondemand",
      "rowCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_733B1881_795A_310E_41D0_71EE0B4E7C7D_0/d/2/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "tags": "ondemand",
      "rowCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_733B1881_795A_310E_41D0_71EE0B4E7C7D_0/d/3/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "rowCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "left": {
    "levels": [
     {
      "url": "media/panorama_733B1881_795A_310E_41D0_71EE0B4E7C7D_0/l/0/{row}_{column}.jpg",
      "colCount": 8,
      "height": 4096,
      "width": 4096,
      "tags": "ondemand",
      "rowCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_733B1881_795A_310E_41D0_71EE0B4E7C7D_0/l/1/{row}_{column}.jpg",
      "colCount": 4,
      "height": 2048,
      "width": 2048,
      "tags": "ondemand",
      "rowCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_733B1881_795A_310E_41D0_71EE0B4E7C7D_0/l/2/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "tags": "ondemand",
      "rowCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_733B1881_795A_310E_41D0_71EE0B4E7C7D_0/l/3/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "rowCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "class": "CubicPanoramaFrame"
  }
 ],
 "label": "IMG_20260414_121320_00_080",
 "id": "panorama_733B1881_795A_310E_41D0_71EE0B4E7C7D",
 "class": "Panorama",
 "overlays": [
  "this.overlay_9613614D_8644_BDF6_41C0_BBE2771244FF",
  "this.overlay_9430F716_8645_A593_41DF_101C0FB34DE4"
 ],
 "partial": false,
 "adjacentPanoramas": [
  {
   "backwardYaw": 2.15,
   "yaw": -177.08,
   "distance": 1,
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_732A663F_795A_1172_41DA_08FB976B5F29"
  }
 ],
 "hfov": 360,
 "pitch": 0,
 "vfov": 180,
 "thumbnailUrl": "media/panorama_733B1881_795A_310E_41D0_71EE0B4E7C7D_t.jpg",
 "hfovMax": 130
},
{
 "id": "effect_FECED7C7_EFE3_EC4A_41C4_2D004D8D2857",
 "class": "FadeInEffect",
 "duration": 1000,
 "easing": "cubic_in_out"
},
{
 "id": "effect_FEC8B7C2_EFE3_EC4A_41E9_6302EF8C8A8B",
 "class": "FadeOutEffect",
 "duration": 1000,
 "easing": "cubic_in_out"
},
{
 "id": "effect_FECF87C7_EFE3_EC4A_41E1_ABD50F2880B4",
 "class": "FadeOutEffect",
 "duration": 1000,
 "easing": "cubic_in_out"
},
{
 "initialPosition": {
  "yaw": -172.93,
  "class": "PanoramaCameraPosition",
  "pitch": -7.19
 },
 "initialSequence": {
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "easing": "cubic_in",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "linear",
    "yawDelta": 323,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "cubic_out",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   }
  ],
  "class": "PanoramaCameraSequence"
 },
 "id": "panorama_7334C51E_795E_1332_41D3_A11F441094B5_camera",
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10
},
{
 "hideDuration": 500,
 "rotationX": 0,
 "yaw": -139.57,
 "rotationZ": 0,
 "showEasing": "cubic_in",
 "rotationY": 0,
 "showDuration": 500,
 "popupMaxWidth": "95%",
 "popupDistance": 100,
 "class": "PopupPanoramaOverlay",
 "popupMaxHeight": "95%",
 "id": "popup_74647F32_798A_88D3_41B8_340BE1EA3095",
 "image": {
  "levels": [
   {
    "url": "media/popup_74647F32_798A_88D3_41B8_340BE1EA3095_0_2.png",
    "width": 419,
    "class": "ImageResourceLevel",
    "height": 1024
   }
  ],
  "class": "ImageResource"
 },
 "pitch": -11.04,
 "hideEasing": "cubic_out",
 "hfov": 1.34
},
{
 "initialPosition": {
  "yaw": 32.76,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "initialSequence": {
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "easing": "cubic_in",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "linear",
    "yawDelta": 323,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "cubic_out",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   }
  ],
  "class": "PanoramaCameraSequence"
 },
 "id": "camera_E7B69696_FCC9_C139_41E0_D55369E26384",
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10
},
{
 "hideDuration": 500,
 "rotationX": 0,
 "yaw": -84.31,
 "rotationZ": 0,
 "showEasing": "cubic_in",
 "rotationY": 0,
 "showDuration": 500,
 "popupMaxWidth": "95%",
 "popupDistance": 100,
 "class": "PopupPanoramaOverlay",
 "popupMaxHeight": "95%",
 "id": "popup_E9D9B055_FCD9_C13B_41D7_72D0D6D3BD06",
 "image": {
  "levels": [
   {
    "url": "media/popup_E9D9B055_FCD9_C13B_41D7_72D0D6D3BD06_0_1.jpg",
    "width": 723,
    "class": "ImageResourceLevel",
    "height": 1024
   }
  ],
  "class": "ImageResource"
 },
 "pitch": -15.85,
 "hideEasing": "cubic_out",
 "hfov": 2.45
},
{
 "hideDuration": 500,
 "rotationX": 0,
 "yaw": -162.29,
 "rotationZ": 0,
 "showEasing": "cubic_in",
 "rotationY": 0,
 "showDuration": 500,
 "popupMaxWidth": "95%",
 "popupDistance": 100,
 "class": "PopupPanoramaOverlay",
 "popupMaxHeight": "95%",
 "id": "popup_76365BC2_798A_8FB3_41D7_CA5C9A27B656",
 "image": {
  "levels": [
   {
    "url": "media/popup_76365BC2_798A_8FB3_41D7_CA5C9A27B656_0_2.png",
    "width": 1023,
    "class": "ImageResourceLevel",
    "height": 721
   }
  ],
  "class": "ImageResource"
 },
 "pitch": -4.59,
 "hideEasing": "cubic_out",
 "hfov": 3.35
},
{
 "id": "effect_FECE07C5_EFE3_EC4E_41C7_4F6B2C3C13ED",
 "class": "FadeOutEffect",
 "duration": 1000,
 "easing": "cubic_in_out"
},
{
 "id": "effect_FECF47C4_EFE3_EC4E_41E7_29AF495BB613",
 "class": "FadeOutEffect",
 "duration": 1000,
 "easing": "cubic_in_out"
},
{
 "initialPosition": {
  "yaw": -8.83,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "automaticZoomSpeed": 10,
 "id": "camera_E40CD53D_FCC9_C36B_41DA_E29AA69D66B6",
 "class": "PanoramaCamera"
},
{
 "initialPosition": {
  "yaw": -41.05,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "initialSequence": {
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "easing": "cubic_in",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "linear",
    "yawDelta": 323,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "cubic_out",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   }
  ],
  "class": "PanoramaCameraSequence"
 },
 "id": "camera_E7E95651_FCC9_C13B_41EE_738C77D904A9",
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10
},
{
 "hideDuration": 500,
 "rotationX": 0,
 "yaw": -145.66,
 "rotationZ": 0,
 "showEasing": "cubic_in",
 "rotationY": 0,
 "showDuration": 500,
 "popupMaxWidth": "95%",
 "popupDistance": 100,
 "class": "PopupPanoramaOverlay",
 "popupMaxHeight": "95%",
 "id": "popup_9DED682A_84F5_602D_41DB_E83E83F08020",
 "image": {
  "levels": [
   {
    "url": "media/popup_9DED682A_84F5_602D_41DB_E83E83F08020_0_2.png",
    "width": 1023,
    "class": "ImageResourceLevel",
    "height": 853
   }
  ],
  "class": "ImageResource"
 },
 "pitch": 11.92,
 "hideEasing": "cubic_out",
 "hfov": 7.73
},
{
 "id": "effect_FEC887C4_EFE3_EC4E_41C1_F3EA59BD9F8C",
 "class": "FadeOutEffect",
 "duration": 1000,
 "easing": "cubic_in_out"
},
{
 "id": "effect_FECD17C8_EFE3_EC47_41E7_4A6BEFD33311",
 "class": "FadeOutEffect",
 "duration": 1000,
 "easing": "cubic_in_out"
},
{
 "id": "effect_FECDA7CD_EFE3_EC5E_41E7_D02AA26CB555",
 "class": "FadeOutEffect",
 "duration": 1000,
 "easing": "cubic_in_out"
},
{
 "id": "effect_FEC837C4_EFE3_EC4E_41EC_230B17FFD95A",
 "class": "FadeOutEffect",
 "duration": 1000,
 "easing": "cubic_in_out"
},
{
 "id": "effect_FECC17CB_EFE3_EC5A_41AB_8A7C51F8097D",
 "class": "FadeOutEffect",
 "duration": 1000,
 "easing": "cubic_in_out"
},
{
 "initialPosition": {
  "yaw": -23.87,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "initialSequence": {
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "easing": "cubic_in",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "linear",
    "yawDelta": 323,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "cubic_out",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   }
  ],
  "class": "PanoramaCameraSequence"
 },
 "id": "camera_E7C265F7_FCC9_C2E7_41DB_B67C0CB7E642",
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10
},
{
 "initialPosition": {
  "yaw": 173.73,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "initialSequence": {
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "easing": "cubic_in",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "linear",
    "yawDelta": 323,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "cubic_out",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   }
  ],
  "class": "PanoramaCameraSequence"
 },
 "id": "camera_E42A45B0_FCC9_C379_41E6_27C8F5E3AF7A",
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10
},
{
 "id": "effect_FECF27C7_EFE3_EC4A_41C5_DDE22B6A1B87",
 "class": "FadeOutEffect",
 "duration": 1000,
 "easing": "cubic_in_out"
},
{
 "frames": [
  {
   "front": {
    "levels": [
     {
      "url": "media/panorama_7329E6F5_795E_3EF6_41D8_241E9964F41D_0/f/0/{row}_{column}.jpg",
      "colCount": 8,
      "height": 4096,
      "width": 4096,
      "tags": "ondemand",
      "rowCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7329E6F5_795E_3EF6_41D8_241E9964F41D_0/f/1/{row}_{column}.jpg",
      "colCount": 4,
      "height": 2048,
      "width": 2048,
      "tags": "ondemand",
      "rowCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7329E6F5_795E_3EF6_41D8_241E9964F41D_0/f/2/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "tags": "ondemand",
      "rowCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7329E6F5_795E_3EF6_41D8_241E9964F41D_0/f/3/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "rowCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "top": {
    "levels": [
     {
      "url": "media/panorama_7329E6F5_795E_3EF6_41D8_241E9964F41D_0/u/0/{row}_{column}.jpg",
      "colCount": 8,
      "height": 4096,
      "width": 4096,
      "tags": "ondemand",
      "rowCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7329E6F5_795E_3EF6_41D8_241E9964F41D_0/u/1/{row}_{column}.jpg",
      "colCount": 4,
      "height": 2048,
      "width": 2048,
      "tags": "ondemand",
      "rowCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7329E6F5_795E_3EF6_41D8_241E9964F41D_0/u/2/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "tags": "ondemand",
      "rowCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7329E6F5_795E_3EF6_41D8_241E9964F41D_0/u/3/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "rowCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "right": {
    "levels": [
     {
      "url": "media/panorama_7329E6F5_795E_3EF6_41D8_241E9964F41D_0/r/0/{row}_{column}.jpg",
      "colCount": 8,
      "height": 4096,
      "width": 4096,
      "tags": "ondemand",
      "rowCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7329E6F5_795E_3EF6_41D8_241E9964F41D_0/r/1/{row}_{column}.jpg",
      "colCount": 4,
      "height": 2048,
      "width": 2048,
      "tags": "ondemand",
      "rowCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7329E6F5_795E_3EF6_41D8_241E9964F41D_0/r/2/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "tags": "ondemand",
      "rowCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7329E6F5_795E_3EF6_41D8_241E9964F41D_0/r/3/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "rowCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "back": {
    "levels": [
     {
      "url": "media/panorama_7329E6F5_795E_3EF6_41D8_241E9964F41D_0/b/0/{row}_{column}.jpg",
      "colCount": 8,
      "height": 4096,
      "width": 4096,
      "tags": "ondemand",
      "rowCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7329E6F5_795E_3EF6_41D8_241E9964F41D_0/b/1/{row}_{column}.jpg",
      "colCount": 4,
      "height": 2048,
      "width": 2048,
      "tags": "ondemand",
      "rowCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7329E6F5_795E_3EF6_41D8_241E9964F41D_0/b/2/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "tags": "ondemand",
      "rowCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7329E6F5_795E_3EF6_41D8_241E9964F41D_0/b/3/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "rowCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "thumbnailUrl": "media/panorama_7329E6F5_795E_3EF6_41D8_241E9964F41D_t.jpg",
   "bottom": {
    "levels": [
     {
      "url": "media/panorama_7329E6F5_795E_3EF6_41D8_241E9964F41D_0/d/0/{row}_{column}.jpg",
      "colCount": 8,
      "height": 4096,
      "width": 4096,
      "tags": "ondemand",
      "rowCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7329E6F5_795E_3EF6_41D8_241E9964F41D_0/d/1/{row}_{column}.jpg",
      "colCount": 4,
      "height": 2048,
      "width": 2048,
      "tags": "ondemand",
      "rowCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7329E6F5_795E_3EF6_41D8_241E9964F41D_0/d/2/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "tags": "ondemand",
      "rowCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7329E6F5_795E_3EF6_41D8_241E9964F41D_0/d/3/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "rowCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "left": {
    "levels": [
     {
      "url": "media/panorama_7329E6F5_795E_3EF6_41D8_241E9964F41D_0/l/0/{row}_{column}.jpg",
      "colCount": 8,
      "height": 4096,
      "width": 4096,
      "tags": "ondemand",
      "rowCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7329E6F5_795E_3EF6_41D8_241E9964F41D_0/l/1/{row}_{column}.jpg",
      "colCount": 4,
      "height": 2048,
      "width": 2048,
      "tags": "ondemand",
      "rowCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7329E6F5_795E_3EF6_41D8_241E9964F41D_0/l/2/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "tags": "ondemand",
      "rowCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7329E6F5_795E_3EF6_41D8_241E9964F41D_0/l/3/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "rowCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "class": "CubicPanoramaFrame"
  }
 ],
 "label": "Jalan Masuk 5",
 "mapLocations": [
  {
   "map": "this.map_81A7C7EC_8C9A_762A_41DA_60D98A2DDD74",
   "x": 6665.3,
   "angle": 90.74,
   "y": 2956.05,
   "class": "PanoramaMapLocation"
  }
 ],
 "id": "panorama_7329E6F5_795E_3EF6_41D8_241E9964F41D",
 "class": "Panorama",
 "overlays": [
  "this.overlay_6855F346_7979_F712_41DC_FE1424AD9605",
  "this.overlay_6BE39FDA_7966_6F33_41C1_757BAE53A703"
 ],
 "partial": false,
 "adjacentPanoramas": [
  {
   "backwardYaw": 167.75,
   "yaw": 175.14,
   "distance": 1,
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_733590C3_795E_F112_41B8_CB3EED805644"
  },
  {
   "backwardYaw": 168.34,
   "yaw": -6.27,
   "distance": 1,
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_732C3B40_795E_770E_41CC_1473FC0A1A20"
  }
 ],
 "hfov": 360,
 "pitch": 0,
 "vfov": 180,
 "thumbnailUrl": "media/panorama_7329E6F5_795E_3EF6_41D8_241E9964F41D_t.jpg",
 "hfovMax": 130
},
{
 "id": "effect_FEC367CE_EFE3_EC5A_41DE_58604B734AAB",
 "class": "FadeInEffect",
 "duration": 1000,
 "easing": "cubic_in_out"
},
{
 "id": "effect_FECD77CA_EFE3_EC5A_41CD_58E9A7E5DF67",
 "class": "FadeOutEffect",
 "duration": 1000,
 "easing": "cubic_in_out"
},
{
 "id": "effect_FEC2C7D0_EFE3_EC46_41E3_6267532A3302",
 "class": "FadeOutEffect",
 "duration": 1000,
 "easing": "cubic_in_out"
},
{
 "hideDuration": 500,
 "rotationX": 0,
 "yaw": -172.51,
 "rotationZ": 0,
 "showEasing": "cubic_in",
 "rotationY": 0,
 "showDuration": 500,
 "popupMaxWidth": "95%",
 "popupDistance": 100,
 "class": "PopupPanoramaOverlay",
 "popupMaxHeight": "95%",
 "id": "popup_765D7BE6_798A_8F72_41C0_3A74AA99D3F1",
 "image": {
  "levels": [
   {
    "url": "media/popup_765D7BE6_798A_8F72_41C0_3A74AA99D3F1_0_2.png",
    "width": 1023,
    "class": "ImageResourceLevel",
    "height": 721
   }
  ],
  "class": "ImageResource"
 },
 "pitch": -6.63,
 "hideEasing": "cubic_out",
 "hfov": 3.34
},
{
 "frames": [
  {
   "front": {
    "levels": [
     {
      "url": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_0/f/0/{row}_{column}.jpg",
      "colCount": 8,
      "height": 4096,
      "width": 4096,
      "tags": "ondemand",
      "rowCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_0/f/1/{row}_{column}.jpg",
      "colCount": 4,
      "height": 2048,
      "width": 2048,
      "tags": "ondemand",
      "rowCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_0/f/2/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "tags": "ondemand",
      "rowCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_0/f/3/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "rowCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "top": {
    "levels": [
     {
      "url": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_0/u/0/{row}_{column}.jpg",
      "colCount": 8,
      "height": 4096,
      "width": 4096,
      "tags": "ondemand",
      "rowCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_0/u/1/{row}_{column}.jpg",
      "colCount": 4,
      "height": 2048,
      "width": 2048,
      "tags": "ondemand",
      "rowCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_0/u/2/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "tags": "ondemand",
      "rowCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_0/u/3/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "rowCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "right": {
    "levels": [
     {
      "url": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_0/r/0/{row}_{column}.jpg",
      "colCount": 8,
      "height": 4096,
      "width": 4096,
      "tags": "ondemand",
      "rowCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_0/r/1/{row}_{column}.jpg",
      "colCount": 4,
      "height": 2048,
      "width": 2048,
      "tags": "ondemand",
      "rowCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_0/r/2/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "tags": "ondemand",
      "rowCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_0/r/3/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "rowCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "back": {
    "levels": [
     {
      "url": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_0/b/0/{row}_{column}.jpg",
      "colCount": 8,
      "height": 4096,
      "width": 4096,
      "tags": "ondemand",
      "rowCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_0/b/1/{row}_{column}.jpg",
      "colCount": 4,
      "height": 2048,
      "width": 2048,
      "tags": "ondemand",
      "rowCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_0/b/2/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "tags": "ondemand",
      "rowCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_0/b/3/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "rowCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "thumbnailUrl": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_t.jpg",
   "bottom": {
    "levels": [
     {
      "url": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_0/d/0/{row}_{column}.jpg",
      "colCount": 8,
      "height": 4096,
      "width": 4096,
      "tags": "ondemand",
      "rowCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_0/d/1/{row}_{column}.jpg",
      "colCount": 4,
      "height": 2048,
      "width": 2048,
      "tags": "ondemand",
      "rowCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_0/d/2/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "tags": "ondemand",
      "rowCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_0/d/3/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "rowCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "left": {
    "levels": [
     {
      "url": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_0/l/0/{row}_{column}.jpg",
      "colCount": 8,
      "height": 4096,
      "width": 4096,
      "tags": "ondemand",
      "rowCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_0/l/1/{row}_{column}.jpg",
      "colCount": 4,
      "height": 2048,
      "width": 2048,
      "tags": "ondemand",
      "rowCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_0/l/2/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "tags": "ondemand",
      "rowCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_0/l/3/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "rowCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "class": "CubicPanoramaFrame"
  }
 ],
 "label": "Dekanat",
 "mapLocations": [
  {
   "map": "this.map_81A7C7EC_8C9A_762A_41DA_60D98A2DDD74",
   "x": 5154.02,
   "angle": 109.32,
   "y": 2736.86,
   "class": "PanoramaMapLocation"
  }
 ],
 "id": "panorama_73C3C913_795A_1332_418B_6DB82AA86B9A",
 "class": "Panorama",
 "overlays": [
  "this.overlay_E596E34A_F01D_A45A_41A2_4E3A37F366FB",
  "this.overlay_681727A8_796A_7F1E_41C2_BEB45CEFAA0B",
  "this.overlay_68A675EA_796E_1312_41A3_B4ACF60DA207",
  "this.overlay_68CE7222_796E_1113_41C3_DD63083DDABD",
  "this.overlay_6B4A4D7D_796E_33F6_41D7_F12FEBCA2C46",
  "this.overlay_6BC6EB56_796B_F732_4183_7A1A9A48BBB5",
  "this.overlay_6A041E4C_796A_3116_41C8_9F834E2E19F2",
  "this.overlay_68B27D64_796A_1316_41C8_E346A4AD51F0",
  "this.overlay_6BF1CD88_796A_131E_41AC_5E6FF5DFE5A9",
  "this.overlay_68B8F513_796A_1331_41D0_9D2EB2ED8709",
  "this.overlay_6B1264FC_796A_72F6_41CC_5783E166F811",
  "this.overlay_6BC4A1DA_796A_1332_41B3_A7D8690C8AD3",
  "this.overlay_6A7F8FB9_796A_2F7E_41D3_42123AC4714D",
  "this.overlay_6A178AD7_796A_3131_41C7_FB76A3DDFED2",
  "this.overlay_6B275282_7969_F112_41C1_930CCA9CE5E4",
  "this.overlay_6AB40376_7966_37F2_41BB_91B69025F530",
  "this.overlay_6D509E9D_7966_1131_41C6_4DC442A2A994",
  "this.popup_74647F32_798A_88D3_41B8_340BE1EA3095",
  "this.popup_77272795_798A_87D1_41DC_5158A2CBB751",
  "this.popup_762D2A32_798B_88D3_41D5_560043672137",
  "this.popup_76355946_798B_88B2_41DD_AFBF91D1320D",
  "this.popup_763FC8FB_798A_8951_41DA_C940055C8CA1",
  "this.popup_76365BC2_798A_8FB3_41D7_CA5C9A27B656",
  "this.popup_765D7BE6_798A_8F72_41C0_3A74AA99D3F1",
  "this.popup_766E42E3_798D_9971_41D2_BFAC812D47E6",
  "this.popup_696EE9D2_798E_8B52_41D6_2D020A5B5C72",
  "this.popup_76843F65_798E_8771_41BB_82610C86C03A",
  "this.overlay_88E9FD3A_8644_E592_41C5_94A6DAE5EEAB",
  "this.overlay_FC970083_EFE5_64CA_41EB_0B75F6C33554",
  "this.popup_FDF5FA1E_EFE6_E7FA_4188_4AD7533BC2CB",
  "this.overlay_FCE1CC1A_EFE3_E3FA_41C0_AA862B7306A7",
  "this.overlay_FCBEAF66_EFE2_9C4A_41E5_F5E1E32859AF",
  "this.overlay_FC3FCF08_EFE5_9DC6_41E9_8B69F6C70BF9",
  "this.overlay_FB2D8081_EFE6_A4C6_41EC_7B24528FE787",
  "this.overlay_FCC09307_EFE6_A5CA_4192_A8797A2D049C",
  "this.overlay_FBE86446_EFE7_EC4A_41E0_AE2F0B940342",
  "this.overlay_FD648B56_EFE7_644A_41C5_9A41B086D22F",
  "this.overlay_FBE1CAD6_EFE5_644A_41E1_2A81DEB5A36A",
  "this.overlay_FC9CEC72_EFE5_7C4A_41E5_3CCA46BC076D",
  "this.overlay_88370818_8647_6B9E_41C5_6707AC2697D3",
  "this.overlay_E5F4907C_F01D_643E_41CC_495C74DF2233",
  "this.overlay_E4D4A8F2_F027_A44A_41EC_B45AE1895D95",
  "this.overlay_E4E4628C_F022_E4DE_41D5_6270E91A43EC",
  "this.overlay_E57B0517_F02E_ADCA_41E1_D176CBE142F8",
  "this.overlay_E4A07B5A_F02D_A47A_41DD_1440456DCEE4",
  "this.overlay_E436F5B5_F023_6CCE_41DB_C5944A4EBE5D",
  "this.overlay_E4CE8B0D_F022_A5D8_41E6_448510FC347D",
  "this.overlay_E5385977_F026_A44A_41C7_70731A630C73",
  "this.overlay_E628C8FC_F026_E43E_41E0_1A90A8BB5E4A",
  "this.overlay_E6040789_F025_ECC6_41C9_9CE4AFEF96D1",
  "this.overlay_E9838821_FCC9_C11A_41D2_6DFFC09FC092",
  "this.overlay_EE131CA4_FCC9_C119_41EC_3994B0E8D439",
  "this.overlay_E9FBAB28_FCC9_4769_41C4_FB9D5216F155",
  "this.popup_E9872091_FCD9_413B_41BD_0CEF9DF56B4F",
  "this.popup_E9D9B055_FCD9_C13B_41D7_72D0D6D3BD06",
  "this.overlay_E8DFB2D9_FCDF_C12B_41EC_24E5725661A9",
  "this.overlay_EE92BEAF_FCD8_C167_41D9_94C517101E2E",
  "this.overlay_E9C1DCB3_FCDB_C17F_41EF_271B82D38EB3",
  "this.popup_E47FDB81_FCCB_471B_41E2_0391083F6A43"
 ],
 "partial": false,
 "adjacentPanoramas": [
  {
   "backwardYaw": 138.95,
   "yaw": -73.87,
   "distance": 1,
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_732A663F_795A_1172_41DA_08FB976B5F29"
  },
  {
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_7337AB58_795E_173E_41D0_979CD2C06DC4"
  }
 ],
 "hfov": 360,
 "audios": [
  "this.audio_697E5691_798A_79D1_41A1_2D79992CAD7C"
 ],
 "vfov": 180,
 "thumbnailUrl": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_t.jpg",
 "hfovMax": 130,
 "pitch": 0
},
{
 "levels": [
  {
   "url": "media/popup_77272795_798A_87D1_41DC_5158A2CBB751_0_0.png",
   "width": 3518,
   "class": "ImageResourceLevel",
   "height": 2479
  },
  {
   "url": "media/popup_77272795_798A_87D1_41DC_5158A2CBB751_0_1.png",
   "width": 2047,
   "class": "ImageResourceLevel",
   "height": 1443
  },
  {
   "url": "media/popup_77272795_798A_87D1_41DC_5158A2CBB751_0_2.png",
   "width": 1023,
   "class": "ImageResourceLevel",
   "height": 721
  },
  {
   "url": "media/popup_77272795_798A_87D1_41DC_5158A2CBB751_0_3.png",
   "width": 511,
   "class": "ImageResourceLevel",
   "height": 360
  }
 ],
 "id": "ImageResource_68A11D68_799B_8B7E_41C8_8B1131697682",
 "class": "ImageResource"
},
{
 "hideDuration": 500,
 "rotationX": 0,
 "yaw": -175.86,
 "rotationZ": 0,
 "showEasing": "cubic_in",
 "rotationY": 0,
 "showDuration": 500,
 "popupMaxWidth": "95%",
 "popupDistance": 100,
 "class": "PopupPanoramaOverlay",
 "popupMaxHeight": "95%",
 "id": "popup_766E42E3_798D_9971_41D2_BFAC812D47E6",
 "image": {
  "levels": [
   {
    "url": "media/popup_766E42E3_798D_9971_41D2_BFAC812D47E6_0_2.png",
    "width": 1023,
    "class": "ImageResourceLevel",
    "height": 721
   }
  ],
  "class": "ImageResource"
 },
 "pitch": 2.16,
 "hideEasing": "cubic_out",
 "hfov": 3.36
},
{
 "initialPosition": {
  "yaw": -104.44,
  "class": "PanoramaCameraPosition",
  "pitch": -11.57
 },
 "initialSequence": {
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "easing": "cubic_in",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "linear",
    "yawDelta": 323,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "cubic_out",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   }
  ],
  "class": "PanoramaCameraSequence"
 },
 "id": "panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_camera",
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10
},
{
 "id": "effect_FEC3C7D0_EFE3_EC46_41D5_80A704F090B2",
 "class": "FadeOutEffect",
 "duration": 1000,
 "easing": "cubic_in_out"
},
{
 "id": "effect_FECEA7C8_EFE3_EC47_41E3_F1C64972A0AC",
 "class": "FadeOutEffect",
 "duration": 1000,
 "easing": "cubic_in_out"
},
{
 "hideDuration": 500,
 "rotationX": 0,
 "yaw": -162.4,
 "rotationZ": 0,
 "showEasing": "cubic_in",
 "rotationY": 0,
 "showDuration": 500,
 "popupMaxWidth": "95%",
 "popupDistance": 100,
 "class": "PopupPanoramaOverlay",
 "popupMaxHeight": "95%",
 "id": "popup_763FC8FB_798A_8951_41DA_C940055C8CA1",
 "image": {
  "levels": [
   {
    "url": "media/popup_763FC8FB_798A_8951_41DA_C940055C8CA1_0_2.png",
    "width": 1023,
    "class": "ImageResourceLevel",
    "height": 721
   }
  ],
  "class": "ImageResource"
 },
 "pitch": 3.15,
 "hideEasing": "cubic_out",
 "hfov": 3.35
},
{
 "frames": [
  {
   "front": {
    "levels": [
     {
      "url": "media/panorama_73259445_795E_1116_41DB_B4DF38EAD57B_0/f/0/{row}_{column}.jpg",
      "colCount": 8,
      "height": 4096,
      "width": 4096,
      "tags": "ondemand",
      "rowCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_73259445_795E_1116_41DB_B4DF38EAD57B_0/f/1/{row}_{column}.jpg",
      "colCount": 4,
      "height": 2048,
      "width": 2048,
      "tags": "ondemand",
      "rowCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_73259445_795E_1116_41DB_B4DF38EAD57B_0/f/2/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "tags": "ondemand",
      "rowCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_73259445_795E_1116_41DB_B4DF38EAD57B_0/f/3/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "rowCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "top": {
    "levels": [
     {
      "url": "media/panorama_73259445_795E_1116_41DB_B4DF38EAD57B_0/u/0/{row}_{column}.jpg",
      "colCount": 8,
      "height": 4096,
      "width": 4096,
      "tags": "ondemand",
      "rowCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_73259445_795E_1116_41DB_B4DF38EAD57B_0/u/1/{row}_{column}.jpg",
      "colCount": 4,
      "height": 2048,
      "width": 2048,
      "tags": "ondemand",
      "rowCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_73259445_795E_1116_41DB_B4DF38EAD57B_0/u/2/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "tags": "ondemand",
      "rowCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_73259445_795E_1116_41DB_B4DF38EAD57B_0/u/3/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "rowCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "right": {
    "levels": [
     {
      "url": "media/panorama_73259445_795E_1116_41DB_B4DF38EAD57B_0/r/0/{row}_{column}.jpg",
      "colCount": 8,
      "height": 4096,
      "width": 4096,
      "tags": "ondemand",
      "rowCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_73259445_795E_1116_41DB_B4DF38EAD57B_0/r/1/{row}_{column}.jpg",
      "colCount": 4,
      "height": 2048,
      "width": 2048,
      "tags": "ondemand",
      "rowCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_73259445_795E_1116_41DB_B4DF38EAD57B_0/r/2/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "tags": "ondemand",
      "rowCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_73259445_795E_1116_41DB_B4DF38EAD57B_0/r/3/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "rowCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "back": {
    "levels": [
     {
      "url": "media/panorama_73259445_795E_1116_41DB_B4DF38EAD57B_0/b/0/{row}_{column}.jpg",
      "colCount": 8,
      "height": 4096,
      "width": 4096,
      "tags": "ondemand",
      "rowCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_73259445_795E_1116_41DB_B4DF38EAD57B_0/b/1/{row}_{column}.jpg",
      "colCount": 4,
      "height": 2048,
      "width": 2048,
      "tags": "ondemand",
      "rowCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_73259445_795E_1116_41DB_B4DF38EAD57B_0/b/2/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "tags": "ondemand",
      "rowCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_73259445_795E_1116_41DB_B4DF38EAD57B_0/b/3/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "rowCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "thumbnailUrl": "media/panorama_73259445_795E_1116_41DB_B4DF38EAD57B_t.jpg",
   "bottom": {
    "levels": [
     {
      "url": "media/panorama_73259445_795E_1116_41DB_B4DF38EAD57B_0/d/0/{row}_{column}.jpg",
      "colCount": 8,
      "height": 4096,
      "width": 4096,
      "tags": "ondemand",
      "rowCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_73259445_795E_1116_41DB_B4DF38EAD57B_0/d/1/{row}_{column}.jpg",
      "colCount": 4,
      "height": 2048,
      "width": 2048,
      "tags": "ondemand",
      "rowCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_73259445_795E_1116_41DB_B4DF38EAD57B_0/d/2/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "tags": "ondemand",
      "rowCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_73259445_795E_1116_41DB_B4DF38EAD57B_0/d/3/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "rowCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "left": {
    "levels": [
     {
      "url": "media/panorama_73259445_795E_1116_41DB_B4DF38EAD57B_0/l/0/{row}_{column}.jpg",
      "colCount": 8,
      "height": 4096,
      "width": 4096,
      "tags": "ondemand",
      "rowCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_73259445_795E_1116_41DB_B4DF38EAD57B_0/l/1/{row}_{column}.jpg",
      "colCount": 4,
      "height": 2048,
      "width": 2048,
      "tags": "ondemand",
      "rowCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_73259445_795E_1116_41DB_B4DF38EAD57B_0/l/2/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "tags": "ondemand",
      "rowCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_73259445_795E_1116_41DB_B4DF38EAD57B_0/l/3/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "rowCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "class": "CubicPanoramaFrame"
  }
 ],
 "label": "Jalan Masuk 2",
 "mapLocations": [
  {
   "map": "this.map_81A7C7EC_8C9A_762A_41DA_60D98A2DDD74",
   "x": 7131.43,
   "angle": -87.56,
   "y": 3976.72,
   "class": "PanoramaMapLocation"
  }
 ],
 "id": "panorama_73259445_795E_1116_41DB_B4DF38EAD57B",
 "class": "Panorama",
 "overlays": [
  "this.overlay_684B771F_797A_7F32_41AA_B1E15F2F4080",
  "this.overlay_6B475171_797A_130E_41D9_189DA81B6886",
  "this.overlay_931E63E2_8641_A958_41DE_4882C8D7462C"
 ],
 "partial": false,
 "adjacentPanoramas": [
  {
   "backwardYaw": 109.76,
   "yaw": 87.61,
   "distance": 1,
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_732C4028_795E_111F_41D2_D52E4FD149C5"
  },
  {
   "backwardYaw": 155.92,
   "yaw": -93.07,
   "distance": 1,
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_732897FE_795A_1EF2_41D2_232B328B8366"
  }
 ],
 "hfov": 360,
 "pitch": 0,
 "vfov": 180,
 "thumbnailUrl": "media/panorama_73259445_795E_1116_41DB_B4DF38EAD57B_t.jpg",
 "hfovMax": 130
},
{
 "id": "effect_FECD77C8_EFE3_EC47_41E4_7B6FBA32EFC5",
 "class": "FadeOutEffect",
 "duration": 1000,
 "easing": "cubic_in_out"
},
{
 "id": "effect_FECD37CA_EFE3_EC5A_41D8_1C736CBA3929",
 "class": "FadeOutEffect",
 "duration": 1000,
 "easing": "cubic_in_out"
},
{
 "initialPosition": {
  "yaw": -92.39,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "initialSequence": {
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "easing": "cubic_in",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "linear",
    "yawDelta": 323,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "cubic_out",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   }
  ],
  "class": "PanoramaCameraSequence"
 },
 "id": "camera_E7637737_FCC9_CF67_41B5_AB19ABA239DC",
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10
},
{
 "items": [
  {
   "begin": "this.MainViewerMapPlayer.set('movementMode', 'constrained')",
   "media": "this.map_968B4330_867E_E938_41D3_3E0E0053A7B8",
   "player": "this.MainViewerMapPlayer",
   "class": "MapPlayListItem"
  }
 ],
 "id": "playList_E4113501_FCC9_C31B_41E2_6BD5A760C385",
 "class": "PlayList"
},
{
 "autoplay": true,
 "loop": true,
 "audio": {
  "oggUrl": "media/audio_697E5691_798A_79D1_41A1_2D79992CAD7C.ogg",
  "mp3Url": "media/audio_697E5691_798A_79D1_41A1_2D79992CAD7C.mp3",
  "class": "AudioResource"
 },
 "id": "audio_697E5691_798A_79D1_41A1_2D79992CAD7C",
 "data": {
  "label": "Mars FKIP Unila 2026 - fkip unila"
 },
 "class": "PanoramaAudio"
},
{
 "levels": [
  {
   "url": "media/popup_E9872091_FCD9_413B_41BD_0CEF9DF56B4F_0_0.jpg",
   "width": 1414,
   "class": "ImageResourceLevel",
   "height": 2000
  },
  {
   "url": "media/popup_E9872091_FCD9_413B_41BD_0CEF9DF56B4F_0_1.jpg",
   "width": 723,
   "class": "ImageResourceLevel",
   "height": 1024
  },
  {
   "url": "media/popup_E9872091_FCD9_413B_41BD_0CEF9DF56B4F_0_2.jpg",
   "width": 361,
   "class": "ImageResourceLevel",
   "height": 512
  }
 ],
 "id": "ImageResource_EE9784A3_FCD8_C11E_41C7_02AB60C8D870",
 "class": "ImageResource"
},
{
 "id": "effect_FEC8A7C4_EFE3_EC4E_41D8_DEC918F76A5E",
 "class": "FadeInEffect",
 "duration": 1000,
 "easing": "cubic_in_out"
},
{
 "id": "effect_FECC17CE_EFE3_EC5A_41D6_517EE1B7D8E7",
 "class": "FadeInEffect",
 "duration": 1000,
 "easing": "cubic_in_out"
},
{
 "id": "effect_FECF07C2_EFE3_EC4A_41ED_FC82F7CDB9A6",
 "class": "FadeOutEffect",
 "duration": 1000,
 "easing": "cubic_in_out"
},
{
 "levels": [
  {
   "url": "media/popup_766E42E3_798D_9971_41D2_BFAC812D47E6_0_0.png",
   "width": 3518,
   "class": "ImageResourceLevel",
   "height": 2479
  },
  {
   "url": "media/popup_766E42E3_798D_9971_41D2_BFAC812D47E6_0_1.png",
   "width": 2047,
   "class": "ImageResourceLevel",
   "height": 1443
  },
  {
   "url": "media/popup_766E42E3_798D_9971_41D2_BFAC812D47E6_0_2.png",
   "width": 1023,
   "class": "ImageResourceLevel",
   "height": 721
  },
  {
   "url": "media/popup_766E42E3_798D_9971_41D2_BFAC812D47E6_0_3.png",
   "width": 511,
   "class": "ImageResourceLevel",
   "height": 360
  }
 ],
 "id": "ImageResource_68A73D6E_799B_8B72_41CE_4FA01B8845E6",
 "class": "ImageResource"
},
{
 "id": "effect_FECED7C5_EFE3_EC4E_41EB_27B5B6E38BE4",
 "class": "FadeOutEffect",
 "duration": 1000,
 "easing": "cubic_in_out"
},
{
 "id": "effect_FECC77CE_EFE3_EC5A_41E5_85B9564DB6FB",
 "class": "FadeOutEffect",
 "duration": 1000,
 "easing": "cubic_in_out"
},
{
 "id": "effect_FECEB7CA_EFE3_EC5A_41DB_DE394F9892AB",
 "class": "FadeOutEffect",
 "duration": 1000,
 "easing": "cubic_in_out"
},
{
 "id": "effect_FEC8C7C4_EFE3_EC4E_41B5_E459AB3A08D3",
 "class": "FadeOutEffect",
 "duration": 1000,
 "easing": "cubic_in_out"
},
{
 "id": "effect_FECFE7C7_EFE3_EC4A_41E3_CE690166CC2D",
 "class": "FadeOutEffect",
 "duration": 1000,
 "easing": "cubic_in_out"
},
{
 "frames": [
  {
   "front": {
    "levels": [
     {
      "url": "media/panorama_76DBDE64_7966_1116_41DE_3E095CADAC22_0/f/0/{row}_{column}.jpg",
      "colCount": 8,
      "height": 4096,
      "width": 4096,
      "tags": "ondemand",
      "rowCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_76DBDE64_7966_1116_41DE_3E095CADAC22_0/f/1/{row}_{column}.jpg",
      "colCount": 4,
      "height": 2048,
      "width": 2048,
      "tags": "ondemand",
      "rowCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_76DBDE64_7966_1116_41DE_3E095CADAC22_0/f/2/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "tags": "ondemand",
      "rowCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_76DBDE64_7966_1116_41DE_3E095CADAC22_0/f/3/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "rowCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "top": {
    "levels": [
     {
      "url": "media/panorama_76DBDE64_7966_1116_41DE_3E095CADAC22_0/u/0/{row}_{column}.jpg",
      "colCount": 8,
      "height": 4096,
      "width": 4096,
      "tags": "ondemand",
      "rowCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_76DBDE64_7966_1116_41DE_3E095CADAC22_0/u/1/{row}_{column}.jpg",
      "colCount": 4,
      "height": 2048,
      "width": 2048,
      "tags": "ondemand",
      "rowCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_76DBDE64_7966_1116_41DE_3E095CADAC22_0/u/2/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "tags": "ondemand",
      "rowCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_76DBDE64_7966_1116_41DE_3E095CADAC22_0/u/3/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "rowCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "right": {
    "levels": [
     {
      "url": "media/panorama_76DBDE64_7966_1116_41DE_3E095CADAC22_0/r/0/{row}_{column}.jpg",
      "colCount": 8,
      "height": 4096,
      "width": 4096,
      "tags": "ondemand",
      "rowCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_76DBDE64_7966_1116_41DE_3E095CADAC22_0/r/1/{row}_{column}.jpg",
      "colCount": 4,
      "height": 2048,
      "width": 2048,
      "tags": "ondemand",
      "rowCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_76DBDE64_7966_1116_41DE_3E095CADAC22_0/r/2/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "tags": "ondemand",
      "rowCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_76DBDE64_7966_1116_41DE_3E095CADAC22_0/r/3/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "rowCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "back": {
    "levels": [
     {
      "url": "media/panorama_76DBDE64_7966_1116_41DE_3E095CADAC22_0/b/0/{row}_{column}.jpg",
      "colCount": 8,
      "height": 4096,
      "width": 4096,
      "tags": "ondemand",
      "rowCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_76DBDE64_7966_1116_41DE_3E095CADAC22_0/b/1/{row}_{column}.jpg",
      "colCount": 4,
      "height": 2048,
      "width": 2048,
      "tags": "ondemand",
      "rowCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_76DBDE64_7966_1116_41DE_3E095CADAC22_0/b/2/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "tags": "ondemand",
      "rowCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_76DBDE64_7966_1116_41DE_3E095CADAC22_0/b/3/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "rowCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "thumbnailUrl": "media/panorama_76DBDE64_7966_1116_41DE_3E095CADAC22_t.jpg",
   "bottom": {
    "levels": [
     {
      "url": "media/panorama_76DBDE64_7966_1116_41DE_3E095CADAC22_0/d/0/{row}_{column}.jpg",
      "colCount": 8,
      "height": 4096,
      "width": 4096,
      "tags": "ondemand",
      "rowCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_76DBDE64_7966_1116_41DE_3E095CADAC22_0/d/1/{row}_{column}.jpg",
      "colCount": 4,
      "height": 2048,
      "width": 2048,
      "tags": "ondemand",
      "rowCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_76DBDE64_7966_1116_41DE_3E095CADAC22_0/d/2/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "tags": "ondemand",
      "rowCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_76DBDE64_7966_1116_41DE_3E095CADAC22_0/d/3/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "rowCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "left": {
    "levels": [
     {
      "url": "media/panorama_76DBDE64_7966_1116_41DE_3E095CADAC22_0/l/0/{row}_{column}.jpg",
      "colCount": 8,
      "height": 4096,
      "width": 4096,
      "tags": "ondemand",
      "rowCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_76DBDE64_7966_1116_41DE_3E095CADAC22_0/l/1/{row}_{column}.jpg",
      "colCount": 4,
      "height": 2048,
      "width": 2048,
      "tags": "ondemand",
      "rowCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_76DBDE64_7966_1116_41DE_3E095CADAC22_0/l/2/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "tags": "ondemand",
      "rowCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_76DBDE64_7966_1116_41DE_3E095CADAC22_0/l/3/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "rowCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "class": "CubicPanoramaFrame"
  }
 ],
 "label": "Gerbang Parkir 2",
 "mapLocations": [
  {
   "map": "this.map_81A7C7EC_8C9A_762A_41DA_60D98A2DDD74",
   "x": 7139.35,
   "angle": 152.27,
   "y": 5841.13,
   "class": "PanoramaMapLocation"
  }
 ],
 "id": "panorama_76DBDE64_7966_1116_41DE_3E095CADAC22",
 "class": "Panorama",
 "overlays": [
  "this.overlay_69895925_7966_7316_41D9_9483552DC1C3",
  "this.overlay_699EA298_7966_313F_41C7_796941606DFB"
 ],
 "partial": false,
 "adjacentPanoramas": [
  {
   "backwardYaw": 171.17,
   "yaw": 23.98,
   "distance": 1,
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_730DE196_795A_3333_41DD_463039028651"
  },
  {
   "backwardYaw": -23.54,
   "yaw": -147.24,
   "distance": 1,
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_732897FE_795A_1EF2_41D2_232B328B8366"
  }
 ],
 "hfov": 360,
 "pitch": 0,
 "vfov": 180,
 "thumbnailUrl": "media/panorama_76DBDE64_7966_1116_41DE_3E095CADAC22_t.jpg",
 "hfovMax": 130
},
{
 "initialPosition": {
  "yaw": 156.66,
  "class": "PanoramaCameraPosition",
  "pitch": -9.07
 },
 "initialSequence": {
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "easing": "cubic_in",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "linear",
    "yawDelta": 323,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "cubic_out",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   }
  ],
  "class": "PanoramaCameraSequence"
 },
 "id": "panorama_7337AB58_795E_173E_41D0_979CD2C06DC4_camera",
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10
},
{
 "id": "effect_FECE37C7_EFE3_EC4A_41EA_B67240B5F760",
 "class": "FadeOutEffect",
 "duration": 1000,
 "easing": "cubic_in_out"
},
{
 "viewerArea": "this.ViewerAreaLabeled_89C27C2D_8643_DF28_41CC_82E4940CEC22",
 "id": "ViewerAreaLabeled_89C27C2D_8643_DF28_41CC_82E4940CEC22MapPlayer",
 "movementMode": "constrained",
 "class": "MapPlayer"
},
{
 "frames": [
  {
   "front": {
    "levels": [
     {
      "url": "media/panorama_7334C51E_795E_1332_41D3_A11F441094B5_0/f/0/{row}_{column}.jpg",
      "colCount": 8,
      "height": 4096,
      "width": 4096,
      "tags": "ondemand",
      "rowCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7334C51E_795E_1332_41D3_A11F441094B5_0/f/1/{row}_{column}.jpg",
      "colCount": 4,
      "height": 2048,
      "width": 2048,
      "tags": "ondemand",
      "rowCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7334C51E_795E_1332_41D3_A11F441094B5_0/f/2/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "tags": "ondemand",
      "rowCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7334C51E_795E_1332_41D3_A11F441094B5_0/f/3/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "rowCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "top": {
    "levels": [
     {
      "url": "media/panorama_7334C51E_795E_1332_41D3_A11F441094B5_0/u/0/{row}_{column}.jpg",
      "colCount": 8,
      "height": 4096,
      "width": 4096,
      "tags": "ondemand",
      "rowCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7334C51E_795E_1332_41D3_A11F441094B5_0/u/1/{row}_{column}.jpg",
      "colCount": 4,
      "height": 2048,
      "width": 2048,
      "tags": "ondemand",
      "rowCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7334C51E_795E_1332_41D3_A11F441094B5_0/u/2/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "tags": "ondemand",
      "rowCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7334C51E_795E_1332_41D3_A11F441094B5_0/u/3/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "rowCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "right": {
    "levels": [
     {
      "url": "media/panorama_7334C51E_795E_1332_41D3_A11F441094B5_0/r/0/{row}_{column}.jpg",
      "colCount": 8,
      "height": 4096,
      "width": 4096,
      "tags": "ondemand",
      "rowCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7334C51E_795E_1332_41D3_A11F441094B5_0/r/1/{row}_{column}.jpg",
      "colCount": 4,
      "height": 2048,
      "width": 2048,
      "tags": "ondemand",
      "rowCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7334C51E_795E_1332_41D3_A11F441094B5_0/r/2/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "tags": "ondemand",
      "rowCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7334C51E_795E_1332_41D3_A11F441094B5_0/r/3/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "rowCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "back": {
    "levels": [
     {
      "url": "media/panorama_7334C51E_795E_1332_41D3_A11F441094B5_0/b/0/{row}_{column}.jpg",
      "colCount": 8,
      "height": 4096,
      "width": 4096,
      "tags": "ondemand",
      "rowCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7334C51E_795E_1332_41D3_A11F441094B5_0/b/1/{row}_{column}.jpg",
      "colCount": 4,
      "height": 2048,
      "width": 2048,
      "tags": "ondemand",
      "rowCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7334C51E_795E_1332_41D3_A11F441094B5_0/b/2/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "tags": "ondemand",
      "rowCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7334C51E_795E_1332_41D3_A11F441094B5_0/b/3/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "rowCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "thumbnailUrl": "media/panorama_7334C51E_795E_1332_41D3_A11F441094B5_t.jpg",
   "bottom": {
    "levels": [
     {
      "url": "media/panorama_7334C51E_795E_1332_41D3_A11F441094B5_0/d/0/{row}_{column}.jpg",
      "colCount": 8,
      "height": 4096,
      "width": 4096,
      "tags": "ondemand",
      "rowCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7334C51E_795E_1332_41D3_A11F441094B5_0/d/1/{row}_{column}.jpg",
      "colCount": 4,
      "height": 2048,
      "width": 2048,
      "tags": "ondemand",
      "rowCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7334C51E_795E_1332_41D3_A11F441094B5_0/d/2/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "tags": "ondemand",
      "rowCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7334C51E_795E_1332_41D3_A11F441094B5_0/d/3/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "rowCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "left": {
    "levels": [
     {
      "url": "media/panorama_7334C51E_795E_1332_41D3_A11F441094B5_0/l/0/{row}_{column}.jpg",
      "colCount": 8,
      "height": 4096,
      "width": 4096,
      "tags": "ondemand",
      "rowCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7334C51E_795E_1332_41D3_A11F441094B5_0/l/1/{row}_{column}.jpg",
      "colCount": 4,
      "height": 2048,
      "width": 2048,
      "tags": "ondemand",
      "rowCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7334C51E_795E_1332_41D3_A11F441094B5_0/l/2/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "tags": "ondemand",
      "rowCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_7334C51E_795E_1332_41D3_A11F441094B5_0/l/3/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "rowCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "class": "CubicPanoramaFrame"
  }
 ],
 "label": "Jalan Masuk 8",
 "id": "panorama_7334C51E_795E_1332_41D3_A11F441094B5",
 "class": "Panorama",
 "overlays": [
  "this.overlay_682F5C78_7966_11FE_41CD_6C1B53783312",
  "this.overlay_6B7F6870_7966_11F0_41C8_0219E9813E08"
 ],
 "partial": false,
 "adjacentPanoramas": [
  {
   "backwardYaw": 156.13,
   "yaw": 6.64,
   "distance": 1,
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_7337AB58_795E_173E_41D0_979CD2C06DC4"
  },
  {
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_73C3C913_795A_1332_418B_6DB82AA86B9A"
  }
 ],
 "hfov": 360,
 "pitch": 0,
 "vfov": 180,
 "thumbnailUrl": "media/panorama_7334C51E_795E_1332_41D3_A11F441094B5_t.jpg",
 "hfovMax": 130
},
{
 "id": "effect_FECEC7C7_EFE3_EC4A_41E3_0B0FCB117141",
 "class": "FadeOutEffect",
 "duration": 1000,
 "easing": "cubic_in_out"
},
{
 "hideDuration": 500,
 "rotationX": 0,
 "yaw": -137.43,
 "rotationZ": 0,
 "showEasing": "cubic_in",
 "rotationY": 0,
 "showDuration": 500,
 "popupMaxWidth": "95%",
 "popupDistance": 100,
 "class": "PopupPanoramaOverlay",
 "popupMaxHeight": "95%",
 "id": "popup_77272795_798A_87D1_41DC_5158A2CBB751",
 "image": {
  "levels": [
   {
    "url": "media/popup_77272795_798A_87D1_41DC_5158A2CBB751_0_2.png",
    "width": 1023,
    "class": "ImageResourceLevel",
    "height": 721
   }
  ],
  "class": "ImageResource"
 },
 "pitch": 1.94,
 "hideEasing": "cubic_out",
 "hfov": 3.11
},
{
 "initialPosition": {
  "yaw": -24.08,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "initialSequence": {
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "easing": "cubic_in",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "linear",
    "yawDelta": 323,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "cubic_out",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   }
  ],
  "class": "PanoramaCameraSequence"
 },
 "id": "camera_E7833680_FCC9_C119_41E2_62412F3993BD",
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10
},
{
 "fieldOfViewOverlayInsideColor": "#0066FF",
 "id": "map_81A7C7EC_8C9A_762A_41DA_60D98A2DDD74",
 "class": "Map",
 "fieldOfViewOverlayOutsideColor": "#252522",
 "width": 11204,
 "label": "maps besar",
 "image": {
  "levels": [
   {
    "url": "media/map_81A7C7EC_8C9A_762A_41DA_60D98A2DDD74.png",
    "width": 3200,
    "class": "ImageResourceLevel",
    "height": 2421
   },
   {
    "url": "media/map_81A7C7EC_8C9A_762A_41DA_60D98A2DDD74_lq.png",
    "width": 294,
    "tags": "preload",
    "class": "ImageResourceLevel",
    "height": 223
   }
  ],
  "class": "ImageResource"
 },
 "minimumZoomFactor": 1,
 "overlays": [
  "this.overlay_9DD49349_905D_2289_41C2_711505566A19",
  "this.overlay_9D32586D_905F_2E89_41DF_AB48C1123197",
  "this.overlay_9C80726A_905F_E28B_41DC_5A2758A06CD3",
  "this.overlay_9C80BE04_905C_E27F_41D8_164DCCD8B329",
  "this.overlay_9D45A425_905D_26B9_41CA_1AA215B32AC1",
  "this.overlay_9CB727E7_905C_E1B9_41CB_46A0C0B86BE6",
  "this.overlay_9D77C761_905B_22B8_41BB_FCBA9A8D5A51",
  "this.overlay_9D502A1F_9064_E289_41E0_FF5E12F0B8F0",
  "this.overlay_9D469102_9065_7E7B_41C0_A1FBB5AE6A1D",
  "this.overlay_F012EAF5_FCB9_46FB_41E1_1E3EA4B859BD",
  "this.overlay_F04CA3DA_FCB8_C729_41EA_63130033B094",
  "this.overlay_ED81546A_FCBB_41E9_41DF_9CFB84F7FE23"
 ],
 "fieldOfViewOverlayInsideOpacity": 0.45,
 "thumbnailUrl": "media/map_81A7C7EC_8C9A_762A_41DA_60D98A2DDD74_t.png",
 "fieldOfViewOverlayRadiusScale": 0.04,
 "fieldOfViewOverlayOutsideOpacity": 0,
 "initialZoomFactor": 1.2,
 "scaleMode": "fit_inside",
 "maximumZoomFactor": 1.2,
 "height": 8477
},
{
 "id": "effect_FECD27CA_EFE3_EC5A_41DB_B85C03989169",
 "class": "FadeOutEffect",
 "duration": 1000,
 "easing": "cubic_in_out"
},
{
 "id": "effect_FECD47CA_EFE3_EC5A_41D3_A7774A92E6B6",
 "class": "FadeOutEffect",
 "duration": 1000,
 "easing": "cubic_in_out"
},
{
 "id": "effect_FECF37C7_EFE3_EC4A_41D8_2809B4EF3336",
 "class": "FadeInEffect",
 "duration": 1000,
 "easing": "cubic_in_out"
},
{
 "initialPosition": {
  "yaw": 89.49,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "initialSequence": {
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "easing": "cubic_in",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "linear",
    "yawDelta": 323,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "cubic_out",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   }
  ],
  "class": "PanoramaCameraSequence"
 },
 "id": "camera_E4224599_FCC9_C32A_41DA_504F94E6AB35",
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10
},
{
 "id": "effect_FEC357CB_EFE3_EC5A_4191_0F54B7826D70",
 "class": "FadeOutEffect",
 "duration": 1000,
 "easing": "cubic_in_out"
},
{
 "initialPosition": {
  "yaw": 86.93,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "initialSequence": {
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "easing": "cubic_in",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "linear",
    "yawDelta": 323,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "cubic_out",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   }
  ],
  "class": "PanoramaCameraSequence"
 },
 "id": "camera_E7BA36AD_FCC9_C16B_41ED_5C6BEB2952E5",
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10
},
{
 "frames": [
  {
   "front": {
    "levels": [
     {
      "url": "media/panorama_732C4028_795E_111F_41D2_D52E4FD149C5_0/f/0/{row}_{column}.jpg",
      "colCount": 8,
      "height": 4096,
      "width": 4096,
      "tags": "ondemand",
      "rowCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_732C4028_795E_111F_41D2_D52E4FD149C5_0/f/1/{row}_{column}.jpg",
      "colCount": 4,
      "height": 2048,
      "width": 2048,
      "tags": "ondemand",
      "rowCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_732C4028_795E_111F_41D2_D52E4FD149C5_0/f/2/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "tags": "ondemand",
      "rowCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_732C4028_795E_111F_41D2_D52E4FD149C5_0/f/3/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "rowCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "top": {
    "levels": [
     {
      "url": "media/panorama_732C4028_795E_111F_41D2_D52E4FD149C5_0/u/0/{row}_{column}.jpg",
      "colCount": 8,
      "height": 4096,
      "width": 4096,
      "tags": "ondemand",
      "rowCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_732C4028_795E_111F_41D2_D52E4FD149C5_0/u/1/{row}_{column}.jpg",
      "colCount": 4,
      "height": 2048,
      "width": 2048,
      "tags": "ondemand",
      "rowCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_732C4028_795E_111F_41D2_D52E4FD149C5_0/u/2/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "tags": "ondemand",
      "rowCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_732C4028_795E_111F_41D2_D52E4FD149C5_0/u/3/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "rowCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "right": {
    "levels": [
     {
      "url": "media/panorama_732C4028_795E_111F_41D2_D52E4FD149C5_0/r/0/{row}_{column}.jpg",
      "colCount": 8,
      "height": 4096,
      "width": 4096,
      "tags": "ondemand",
      "rowCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_732C4028_795E_111F_41D2_D52E4FD149C5_0/r/1/{row}_{column}.jpg",
      "colCount": 4,
      "height": 2048,
      "width": 2048,
      "tags": "ondemand",
      "rowCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_732C4028_795E_111F_41D2_D52E4FD149C5_0/r/2/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "tags": "ondemand",
      "rowCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_732C4028_795E_111F_41D2_D52E4FD149C5_0/r/3/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "rowCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "back": {
    "levels": [
     {
      "url": "media/panorama_732C4028_795E_111F_41D2_D52E4FD149C5_0/b/0/{row}_{column}.jpg",
      "colCount": 8,
      "height": 4096,
      "width": 4096,
      "tags": "ondemand",
      "rowCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_732C4028_795E_111F_41D2_D52E4FD149C5_0/b/1/{row}_{column}.jpg",
      "colCount": 4,
      "height": 2048,
      "width": 2048,
      "tags": "ondemand",
      "rowCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_732C4028_795E_111F_41D2_D52E4FD149C5_0/b/2/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "tags": "ondemand",
      "rowCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_732C4028_795E_111F_41D2_D52E4FD149C5_0/b/3/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "rowCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "thumbnailUrl": "media/panorama_732C4028_795E_111F_41D2_D52E4FD149C5_t.jpg",
   "bottom": {
    "levels": [
     {
      "url": "media/panorama_732C4028_795E_111F_41D2_D52E4FD149C5_0/d/0/{row}_{column}.jpg",
      "colCount": 8,
      "height": 4096,
      "width": 4096,
      "tags": "ondemand",
      "rowCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_732C4028_795E_111F_41D2_D52E4FD149C5_0/d/1/{row}_{column}.jpg",
      "colCount": 4,
      "height": 2048,
      "width": 2048,
      "tags": "ondemand",
      "rowCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_732C4028_795E_111F_41D2_D52E4FD149C5_0/d/2/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "tags": "ondemand",
      "rowCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_732C4028_795E_111F_41D2_D52E4FD149C5_0/d/3/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "rowCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "left": {
    "levels": [
     {
      "url": "media/panorama_732C4028_795E_111F_41D2_D52E4FD149C5_0/l/0/{row}_{column}.jpg",
      "colCount": 8,
      "height": 4096,
      "width": 4096,
      "tags": "ondemand",
      "rowCount": 8,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_732C4028_795E_111F_41D2_D52E4FD149C5_0/l/1/{row}_{column}.jpg",
      "colCount": 4,
      "height": 2048,
      "width": 2048,
      "tags": "ondemand",
      "rowCount": 4,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_732C4028_795E_111F_41D2_D52E4FD149C5_0/l/2/{row}_{column}.jpg",
      "colCount": 2,
      "height": 1024,
      "width": 1024,
      "tags": "ondemand",
      "rowCount": 2,
      "class": "TiledImageResourceLevel"
     },
     {
      "url": "media/panorama_732C4028_795E_111F_41D2_D52E4FD149C5_0/l/3/{row}_{column}.jpg",
      "colCount": 1,
      "height": 512,
      "width": 512,
      "tags": [
       "ondemand",
       "preload"
      ],
      "rowCount": 1,
      "class": "TiledImageResourceLevel"
     }
    ],
    "class": "ImageResource"
   },
   "class": "CubicPanoramaFrame"
  }
 ],
 "label": "Jalan Masuk 3",
 "mapLocations": [
  {
   "map": "this.map_81A7C7EC_8C9A_762A_41DA_60D98A2DDD74",
   "x": 7157.56,
   "angle": 83.64,
   "y": 3399.7,
   "class": "PanoramaMapLocation"
  }
 ],
 "id": "panorama_732C4028_795E_111F_41D2_D52E4FD149C5",
 "class": "Panorama",
 "overlays": [
  "this.overlay_685CECFA_797A_12F3_41CA_284AB39877D8",
  "this.overlay_6B19834E_797A_3712_41C2_6C2619E66D7D",
  "this.overlay_9303F95E_8642_F968_41D4_144496208BD4"
 ],
 "partial": false,
 "adjacentPanoramas": [
  {
   "backwardYaw": 87.61,
   "yaw": 109.76,
   "distance": 1,
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_73259445_795E_1116_41DB_B4DF38EAD57B"
  },
  {
   "backwardYaw": 55.11,
   "yaw": -90.51,
   "distance": 1,
   "class": "AdjacentPanorama",
   "panorama": "this.panorama_732C3B40_795E_770E_41CC_1473FC0A1A20"
  }
 ],
 "hfov": 360,
 "pitch": 0,
 "vfov": 180,
 "thumbnailUrl": "media/panorama_732C4028_795E_111F_41D2_D52E4FD149C5_t.jpg",
 "hfovMax": 130
},
{
 "id": "effect_FECCB7CE_EFE3_EC5A_41CF_F8A3035AF8FA",
 "class": "FadeOutEffect",
 "duration": 1000,
 "easing": "cubic_in_out"
},
{
 "id": "effect_FECCC7CE_EFE3_EC5A_41DA_28F4DB1D9189",
 "class": "FadeOutEffect",
 "duration": 1000,
 "easing": "cubic_in_out"
},
{
 "levels": [
  {
   "url": "media/popup_FDF5FA1E_EFE6_E7FA_4188_4AD7533BC2CB_0_0.png",
   "width": 3518,
   "class": "ImageResourceLevel",
   "height": 2479
  },
  {
   "url": "media/popup_FDF5FA1E_EFE6_E7FA_4188_4AD7533BC2CB_0_1.png",
   "width": 2047,
   "class": "ImageResourceLevel",
   "height": 1443
  },
  {
   "url": "media/popup_FDF5FA1E_EFE6_E7FA_4188_4AD7533BC2CB_0_2.png",
   "width": 1023,
   "class": "ImageResourceLevel",
   "height": 721
  },
  {
   "url": "media/popup_FDF5FA1E_EFE6_E7FA_4188_4AD7533BC2CB_0_3.png",
   "width": 511,
   "class": "ImageResourceLevel",
   "height": 360
  }
 ],
 "id": "ImageResource_FD4689EA_EFE2_A45A_41DC_165EB5D17961",
 "class": "ImageResource"
},
{
 "hideDuration": 500,
 "rotationX": 0,
 "yaw": -107.77,
 "rotationZ": 0,
 "showEasing": "cubic_in",
 "rotationY": 0,
 "showDuration": 500,
 "popupMaxWidth": "95%",
 "popupDistance": 100,
 "class": "PopupPanoramaOverlay",
 "popupMaxHeight": "95%",
 "id": "popup_E47FDB81_FCCB_471B_41E2_0391083F6A43",
 "image": {
  "levels": [
   {
    "url": "media/popup_E47FDB81_FCCB_471B_41E2_0391083F6A43_0_1.jpg",
    "width": 723,
    "class": "ImageResourceLevel",
    "height": 1024
   }
  ],
  "class": "ImageResource"
 },
 "pitch": -14.1,
 "hideEasing": "cubic_out",
 "hfov": 2.47
},
{
 "initialPosition": {
  "yaw": 166.67,
  "class": "PanoramaCameraPosition",
  "pitch": -2.5
 },
 "initialSequence": {
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "easing": "cubic_in",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "linear",
    "yawDelta": 323,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "cubic_out",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   }
  ],
  "class": "PanoramaCameraSequence"
 },
 "id": "panorama_732C3B40_795E_770E_41CC_1473FC0A1A20_camera",
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10
},
{
 "id": "effect_FEC827C4_EFE3_EC4E_41E4_E39992F6576A",
 "class": "FadeOutEffect",
 "duration": 1000,
 "easing": "cubic_in_out"
},
{
 "id": "effect_FECEE7CA_EFE3_EC5A_41DB_4876643494E4",
 "class": "FadeOutEffect",
 "duration": 1000,
 "easing": "cubic_in_out"
},
{
 "initialPosition": {
  "yaw": 175.93,
  "class": "PanoramaCameraPosition",
  "pitch": -5.94
 },
 "initialSequence": {
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "easing": "cubic_in",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "linear",
    "yawDelta": 323,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "cubic_out",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   }
  ],
  "class": "PanoramaCameraSequence"
 },
 "id": "panorama_7329E6F5_795E_3EF6_41D8_241E9964F41D_camera",
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10
},
{
 "id": "effect_FECE37C5_EFE3_EC4E_41A3_35D853105567",
 "class": "FadeOutEffect",
 "duration": 1000,
 "easing": "cubic_in_out"
},
{
 "id": "effect_FECF67C4_EFE3_EC4E_41E2_6132EE61A5A5",
 "class": "FadeOutEffect",
 "duration": 1000,
 "easing": "cubic_in_out"
},
{
 "initialPosition": {
  "yaw": 168.33,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "initialSequence": {
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "easing": "cubic_in",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "linear",
    "yawDelta": 323,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "cubic_out",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   }
  ],
  "class": "PanoramaCameraSequence"
 },
 "id": "camera_E7D5D5C8_FCC9_C32A_41DB_C427D9D218B9",
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10
},
{
 "initialPosition": {
  "yaw": -11.66,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "initialSequence": {
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "easing": "cubic_in",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "linear",
    "yawDelta": 323,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "cubic_out",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   }
  ],
  "class": "PanoramaCameraSequence"
 },
 "id": "camera_E7E2A63A_FCC9_C169_41CB_AC7399C72931",
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10
},
{
 "id": "effect_FECFA7C7_EFE3_EC4A_41C5_4E2C9C517E44",
 "class": "FadeOutEffect",
 "duration": 1000,
 "easing": "cubic_in_out"
},
{
 "initialPosition": {
  "yaw": -31.27,
  "class": "PanoramaCameraPosition",
  "pitch": -5.94
 },
 "initialSequence": {
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "easing": "cubic_in",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "linear",
    "yawDelta": 323,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "cubic_out",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   }
  ],
  "class": "PanoramaCameraSequence"
 },
 "id": "panorama_732A663F_795A_1172_41DA_08FB976B5F29_camera",
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10
},
{
 "id": "effect_FEC357CE_EFE3_EC5A_41EA_BC4D0DD9A39C",
 "class": "FadeOutEffect",
 "duration": 1000,
 "easing": "cubic_in_out"
},
{
 "id": "effect_FECE67C5_EFE3_EC4E_41DA_EE769117FA8E",
 "class": "FadeOutEffect",
 "duration": 1000,
 "easing": "cubic_in_out"
},
{
 "hideDuration": 500,
 "rotationX": 0,
 "yaw": 159.85,
 "rotationZ": 0,
 "showEasing": "cubic_in",
 "rotationY": 0,
 "showDuration": 500,
 "popupMaxWidth": "95%",
 "popupDistance": 100,
 "class": "PopupPanoramaOverlay",
 "popupMaxHeight": "95%",
 "id": "popup_76843F65_798E_8771_41BB_82610C86C03A",
 "image": {
  "levels": [
   {
    "url": "media/popup_76843F65_798E_8771_41BB_82610C86C03A_0_5.png",
    "width": 415,
    "class": "ImageResourceLevel",
    "height": 1024
   }
  ],
  "class": "ImageResource"
 },
 "pitch": -13.01,
 "hideEasing": "cubic_out",
 "hfov": 1.35
},
{
 "id": "effect_FEC8E7C2_EFE3_EC4A_41D7_D3093AB55AA6",
 "class": "FadeOutEffect",
 "duration": 1000,
 "easing": "cubic_in_out"
},
{
 "id": "effect_FECE87C5_EFE3_EC4E_41E7_4BB98A2371EF",
 "class": "FadeOutEffect",
 "duration": 1000,
 "easing": "cubic_in_out"
},
{
 "id": "effect_FECC67CB_EFE3_EC5A_41E3_DFFEB8C64D17",
 "class": "FadeOutEffect",
 "duration": 1000,
 "easing": "cubic_in_out"
},
{
 "levels": [
  {
   "url": "media/popup_76355946_798B_88B2_41DD_AFBF91D1320D_0_0.png",
   "width": 3518,
   "class": "ImageResourceLevel",
   "height": 2479
  },
  {
   "url": "media/popup_76355946_798B_88B2_41DD_AFBF91D1320D_0_1.png",
   "width": 2047,
   "class": "ImageResourceLevel",
   "height": 1443
  },
  {
   "url": "media/popup_76355946_798B_88B2_41DD_AFBF91D1320D_0_2.png",
   "width": 1023,
   "class": "ImageResourceLevel",
   "height": 721
  },
  {
   "url": "media/popup_76355946_798B_88B2_41DD_AFBF91D1320D_0_3.png",
   "width": 511,
   "class": "ImageResourceLevel",
   "height": 360
  }
 ],
 "id": "ImageResource_68A4BD69_799B_8B71_41B3_7C449F5669A6",
 "class": "ImageResource"
},
{
 "initialPosition": {
  "yaw": 66.07,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "initialSequence": {
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "easing": "cubic_in",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "linear",
    "yawDelta": 323,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "cubic_out",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   }
  ],
  "class": "PanoramaCameraSequence"
 },
 "id": "camera_E7AFC6C4_FCC9_C119_41D7_C7D64884D64E",
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10
},
{
 "initialPosition": {
  "yaw": -177.85,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "initialSequence": {
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "easing": "cubic_in",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "linear",
    "yawDelta": 323,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "cubic_out",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   }
  ],
  "class": "PanoramaCameraSequence"
 },
 "id": "camera_E43B8582_FCC9_C319_41E8_7E856F3D469E",
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10
},
{
 "id": "effect_FECD07CA_EFE3_EC5A_41E0_513B7BACF3A2",
 "class": "FadeOutEffect",
 "duration": 1000,
 "easing": "cubic_in_out"
},
{
 "id": "effect_FEC8D7C2_EFE3_EC4A_41E7_C008FF2D914E",
 "class": "FadeOutEffect",
 "duration": 1000,
 "easing": "cubic_in_out"
},
{
 "id": "effect_FEC317CB_EFE3_EC5A_41E6_C436288E6AF7",
 "class": "FadeOutEffect",
 "duration": 1000,
 "easing": "cubic_in_out"
},
{
 "id": "effect_FECCF7CB_EFE3_EC5A_41E6_71C335C578EB",
 "class": "FadeInEffect",
 "duration": 1000,
 "easing": "cubic_in_out"
},
{
 "id": "effect_FECE67C7_EFE3_EC4A_41D5_E2CB0BCA72E7",
 "class": "FadeOutEffect",
 "duration": 1000,
 "easing": "cubic_in_out"
},
{
 "initialPosition": {
  "yaw": -173.36,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "initialSequence": {
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "easing": "cubic_in",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "linear",
    "yawDelta": 323,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "cubic_out",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   }
  ],
  "class": "PanoramaCameraSequence"
 },
 "id": "camera_E7DDF5DF_FCC9_C327_41E5_835D657820A8",
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10
},
{
 "id": "effect_FEC3E7CE_EFE3_EC5A_41E6_DAC58D78A261",
 "class": "FadeOutEffect",
 "duration": 1000,
 "easing": "cubic_in_out"
},
{
 "initialPosition": {
  "yaw": 156.46,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "initialSequence": {
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "easing": "cubic_in",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "linear",
    "yawDelta": 323,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "cubic_out",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   }
  ],
  "class": "PanoramaCameraSequence"
 },
 "id": "camera_E409E553_FCC9_C33E_41E3_BA576F1391BE",
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10
},
{
 "initialPosition": {
  "yaw": 0,
  "class": "PanoramaCameraPosition",
  "pitch": 0
 },
 "initialSequence": {
  "restartMovementOnUserInteraction": false,
  "movements": [
   {
    "easing": "cubic_in",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "linear",
    "yawDelta": 323,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   },
   {
    "easing": "cubic_out",
    "yawDelta": 18.5,
    "class": "DistancePanoramaCameraMovement",
    "yawSpeed": 7.96
   }
  ],
  "class": "PanoramaCameraSequence"
 },
 "id": "panorama_7339EA8B_795A_1112_41D9_B4821535CB6C_camera",
 "class": "PanoramaCamera",
 "automaticZoomSpeed": 10
},
{
 "progressBarBorderSize": 0,
 "id": "MainViewer",
 "width": "100%",
 "playbackBarProgressBorderRadius": 0,
 "progressBarBorderRadius": 0,
 "toolTipShadowOpacity": 1,
 "playbackBarBorderRadius": 0,
 "toolTipFontStyle": "normal",
 "playbackBarProgressBorderColor": "#000000",
 "minHeight": 50,
 "toolTipFontFamily": "Arial",
 "propagateClick": true,
 "toolTipTextShadowOpacity": 0,
 "playbackBarHeadBorderRadius": 0,
 "progressLeft": 0,
 "playbackBarHeadBorderSize": 0,
 "playbackBarProgressOpacity": 1,
 "playbackBarBorderSize": 0,
 "transitionDuration": 500,
 "paddingRight": 0,
 "minWidth": 100,
 "playbackBarBackgroundOpacity": 1,
 "height": "100%",
 "toolTipFontColor": "#606060",
 "playbackBarHeadBorderColor": "#000000",
 "vrPointerSelectionColor": "#FF6600",
 "playbackBarHeadBackgroundColor": [
  "#111111",
  "#666666"
 ],
 "class": "ViewerArea",
 "toolTipShadowHorizontalLength": 0,
 "playbackBarHeadShadowColor": "#000000",
 "toolTipShadowVerticalLength": 0,
 "toolTipBackgroundColor": "#FFFFFF",
 "progressRight": 0,
 "firstTransitionDuration": 0,
 "progressOpacity": 1,
 "borderSize": 0,
 "vrPointerSelectionTime": 2000,
 "progressBarBackgroundColorDirection": "vertical",
 "progressBottom": 0,
 "progressHeight": 10,
 "playbackBarHeadShadow": true,
 "shadow": false,
 "playbackBarHeadBackgroundColorDirection": "vertical",
 "progressBackgroundOpacity": 1,
 "playbackBarProgressBackgroundColor": [
  "#3399FF"
 ],
 "playbackBarOpacity": 1,
 "toolTipPaddingRight": 6,
 "playbackBarHeadShadowVerticalLength": 0,
 "playbackBarHeadShadowOpacity": 0.7,
 "toolTipBorderSize": 1,
 "toolTipPaddingLeft": 6,
 "toolTipPaddingTop": 4,
 "vrPointerColor": "#FFFFFF",
 "toolTipDisplayTime": 600,
 "progressBarOpacity": 1,
 "playbackBarBorderColor": "#FFFFFF",
 "progressBorderSize": 0,
 "transitionMode": "fade_out_fade_in",
 "displayTooltipInTouchScreens": true,
 "toolTipBorderRadius": 3,
 "borderRadius": 0,
 "paddingLeft": 0,
 "playbackBarProgressBackgroundColorRatios": [
  0
 ],
 "progressBorderRadius": 0,
 "playbackBarLeft": 0,
 "progressBackgroundColorRatios": [
  0
 ],
 "playbackBarHeadHeight": 15,
 "playbackBarHeadShadowBlurRadius": 3,
 "playbackBarHeadBackgroundColorRatios": [
  0,
  1
 ],
 "progressBarBorderColor": "#000000",
 "toolTipBorderColor": "#FFFFFF",
 "progressBarBackgroundColorRatios": [
  0
 ],
 "progressBackgroundColorDirection": "vertical",
 "toolTipShadowSpread": 0,
 "toolTipShadowBlurRadius": 3,
 "playbackBarBottom": 5,
 "toolTipTextShadowColor": "#000000",
 "toolTipOpacity": 1,
 "playbackBarHeadOpacity": 1,
 "progressBarBackgroundColor": [
  "#3399FF"
 ],
 "paddingTop": 0,
 "progressBorderColor": "#000000",
 "toolTipPaddingBottom": 4,
 "paddingBottom": 0,
 "toolTipFontSize": "1.11vmin",
 "toolTipTextShadowBlurRadius": 3,
 "progressBackgroundColor": [
  "#FFFFFF"
 ],
 "playbackBarProgressBackgroundColorDirection": "vertical",
 "toolTipShadowColor": "#333333",
 "playbackBarBackgroundColor": [
  "#FFFFFF"
 ],
 "data": {
  "name": "Main Viewer"
 },
 "playbackBarHeight": 10,
 "playbackBarHeadShadowHorizontalLength": 0,
 "playbackBarHeadWidth": 6,
 "playbackBarBackgroundColorDirection": "vertical",
 "toolTipFontWeight": "normal",
 "playbackBarProgressBorderSize": 0,
 "playbackBarRight": 0
},
{
 "horizontalAlign": "center",
 "maxHeight": 990,
 "maxWidth": 1211,
 "id": "Image_70F2C82F_7C98_AB10_41C5_A94074EF4D5A",
 "left": 0,
 "width": 192,
 "backgroundOpacity": 0,
 "borderRadius": 0,
 "url": "skin/Image_70F2C82F_7C98_AB10_41C5_A94074EF4D5A.png",
 "paddingLeft": 0,
 "minHeight": 1,
 "propagateClick": false,
 "top": 0,
 "verticalAlign": "middle",
 "paddingRight": 0,
 "height": 159,
 "minWidth": 1,
 "class": "Image",
 "paddingTop": 0,
 "paddingBottom": 0,
 "click": "if(!this.ViewerAreaLabeled_89C27C2D_8643_DF28_41CC_82E4940CEC22.get('visible')){ this.setComponentVisibility(this.ViewerAreaLabeled_89C27C2D_8643_DF28_41CC_82E4940CEC22, true, 0, null, null, false) } else { this.setComponentVisibility(this.ViewerAreaLabeled_89C27C2D_8643_DF28_41CC_82E4940CEC22, false, 0, null, null, false) }",
 "borderSize": 0,
 "scaleMode": "fit_inside",
 "data": {
  "name": "Map_Kecil"
 },
 "shadow": false
},
{
 "horizontalAlign": "center",
 "maxHeight": 500,
 "maxWidth": 2000,
 "id": "Image_DB8978FB_D744_598D_41DC_8A00426BBA2F",
 "backgroundOpacity": 0,
 "width": 364,
 "right": 0,
 "borderRadius": 0,
 "url": "skin/Image_DB8978FB_D744_598D_41DC_8A00426BBA2F.png",
 "paddingLeft": 0,
 "minHeight": 1,
 "propagateClick": false,
 "top": 0,
 "verticalAlign": "middle",
 "paddingRight": 0,
 "height": 88,
 "minWidth": 1,
 "class": "Image",
 "paddingTop": 0,
 "paddingBottom": 0,
 "borderSize": 0,
 "scaleMode": "fit_inside",
 "data": {
  "name": "FKIPUNILA"
 },
 "shadow": false
},
{
 "horizontalAlign": "left",
 "scrollBarOpacity": 0.5,
 "id": "Container_995DA95F_88CD_80C1_41DE_FDAFA4A0A41E",
 "backgroundOpacity": 0,
 "width": 115.05,
 "scrollBarVisible": "rollOver",
 "right": "0%",
 "children": [
  "this.Container_995D095F_88CD_80C1_417B_8E79784ADDC5",
  "this.Container_995D295F_88CD_80C1_41D5_A962D030C944"
 ],
 "scrollBarMargin": 2,
 "borderRadius": 0,
 "paddingLeft": 0,
 "overflow": "visible",
 "minHeight": 1,
 "propagateClick": true,
 "verticalAlign": "top",
 "paddingRight": 0,
 "bottom": "0%",
 "scrollBarWidth": 10,
 "height": 380.15,
 "minWidth": 1,
 "layout": "absolute",
 "class": "Container",
 "paddingTop": 0,
 "paddingBottom": 0,
 "gap": 10,
 "borderSize": 0,
 "contentOpaque": false,
 "scrollBarColor": "#000000",
 "data": {
  "name": "Icon"
 },
 "shadow": false
},
{
 "horizontalAlign": "left",
 "scrollBarOpacity": 0.5,
 "id": "Container_9D24107D_8C8B_CA2A_41C0_40D98DA75978",
 "left": "0%",
 "width": "100%",
 "scrollBarVisible": "rollOver",
 "backgroundOpacity": 0.77,
 "overflow": "scroll",
 "scrollBarMargin": 2,
 "borderRadius": 0,
 "paddingLeft": 0,
 "backgroundColorRatios": [
  0,
  1
 ],
 "propagateClick": false,
 "minHeight": 1,
 "scrollBarWidth": 10,
 "top": "0%",
 "paddingRight": 0,
 "backgroundColor": [
  "#000000",
  "#000000"
 ],
 "verticalAlign": "top",
 "minWidth": 1,
 "layout": "absolute",
 "height": "100%",
 "borderSize": 0,
 "class": "Container",
 "paddingTop": 0,
 "backgroundColorDirection": "vertical",
 "paddingBottom": 0,
 "gap": 10,
 "contentOpaque": false,
 "scrollBarColor": "#000000",
 "data": {
  "name": "Container9750"
 },
 "shadow": false
},
{
 "horizontalAlign": "center",
 "maxHeight": 949,
 "maxWidth": 1263,
 "id": "Image_9C834A50_8C8A_FE79_41CB_FEAA0EFF011F",
 "left": "11.73%",
 "backgroundOpacity": 0,
 "right": "10.83%",
 "borderRadius": 0,
 "url": "skin/Image_9C834A50_8C8A_FE79_41CB_FEAA0EFF011F.png",
 "paddingLeft": 0,
 "propagateClick": false,
 "minHeight": 1,
 "top": "0%",
 "verticalAlign": "middle",
 "paddingRight": 0,
 "bottom": "0.08%",
 "minWidth": 1,
 "borderSize": 0,
 "class": "Image",
 "paddingTop": 0,
 "paddingBottom": 0,
 "click": "this.setComponentVisibility(this.Container_9D24107D_8C8B_CA2A_41C0_40D98DA75978, false, 0, null, null, false); this.setComponentVisibility(this.Image_9C834A50_8C8A_FE79_41CB_FEAA0EFF011F, false, 0, null, null, false)",
 "scaleMode": "fit_inside",
 "data": {
  "name": "Image4661"
 },
 "shadow": false
},
{
 "horizontalAlign": "center",
 "maxWidth": 2000,
 "id": "Image_D840D102_D75C_687D_41E2_5A69FB769B4F",
 "left": 0,
 "maxHeight": 500,
 "backgroundOpacity": 0,
 "width": 364,
 "borderRadius": 0,
 "url": "skin/Image_D840D102_D75C_687D_41E2_5A69FB769B4F.png",
 "paddingLeft": 0,
 "minHeight": 1,
 "propagateClick": false,
 "verticalAlign": "middle",
 "paddingRight": 0,
 "bottom": 0,
 "height": 88,
 "minWidth": 1,
 "class": "Image",
 "paddingTop": 0,
 "paddingBottom": 0,
 "borderSize": 0,
 "scaleMode": "fit_inside",
 "data": {
  "name": "Pintu_Masuk"
 },
 "shadow": false,
 "visible": false
},
{
 "horizontalAlign": "center",
 "maxWidth": 2000,
 "id": "Image_E26445DD_EFE6_AC7E_41DE_E8DA37C7CAEA",
 "left": 0,
 "maxHeight": 500,
 "backgroundOpacity": 0,
 "width": 364,
 "borderRadius": 0,
 "url": "skin/Image_E26445DD_EFE6_AC7E_41DE_E8DA37C7CAEA.png",
 "paddingLeft": 0,
 "minHeight": 1,
 "propagateClick": false,
 "verticalAlign": "middle",
 "paddingRight": 0,
 "bottom": 0,
 "height": 88,
 "minWidth": 1,
 "class": "Image",
 "paddingTop": 0,
 "paddingBottom": 0,
 "borderSize": 0,
 "scaleMode": "fit_inside",
 "data": {
  "name": "Jalan_Utama"
 },
 "shadow": false,
 "visible": false
},
{
 "horizontalAlign": "center",
 "maxWidth": 2000,
 "id": "Image_E287C216_EFE5_A7CA_41C9_5682F1474932",
 "left": 0,
 "maxHeight": 500,
 "backgroundOpacity": 0,
 "width": 364,
 "borderRadius": 0,
 "url": "skin/Image_E287C216_EFE5_A7CA_41C9_5682F1474932.png",
 "paddingLeft": 0,
 "minHeight": 1,
 "propagateClick": false,
 "verticalAlign": "middle",
 "paddingRight": 0,
 "bottom": 0,
 "height": 88,
 "minWidth": 1,
 "class": "Image",
 "paddingTop": 0,
 "paddingBottom": 0,
 "borderSize": 0,
 "scaleMode": "fit_inside",
 "data": {
  "name": "Jalan_Lorong"
 },
 "shadow": false,
 "visible": false
},
{
 "horizontalAlign": "center",
 "maxWidth": 2000,
 "id": "Image_E375B086_EFE3_A4CA_41E5_CBB39B1E10A0",
 "left": 0,
 "maxHeight": 500,
 "backgroundOpacity": 0,
 "width": 364,
 "borderRadius": 0,
 "url": "skin/Image_E375B086_EFE3_A4CA_41E5_CBB39B1E10A0.png",
 "paddingLeft": 0,
 "minHeight": 1,
 "propagateClick": false,
 "verticalAlign": "middle",
 "paddingRight": 0,
 "bottom": 0,
 "height": 88,
 "minWidth": 1,
 "class": "Image",
 "paddingTop": 0,
 "paddingBottom": 0,
 "borderSize": 0,
 "scaleMode": "fit_inside",
 "data": {
  "name": "Gedung A"
 },
 "shadow": false,
 "visible": false
},
{
 "progressBarBorderSize": 0,
 "id": "ViewerAreaLabeled_89C27C2D_8643_DF28_41CC_82E4940CEC22",
 "left": "5%",
 "playbackBarProgressBorderRadius": 0,
 "toolTipShadowOpacity": 1,
 "right": "5%",
 "playbackBarBorderRadius": 0,
 "progressBarBorderRadius": 0,
 "toolTipFontStyle": "normal",
 "playbackBarProgressBorderColor": "#000000",
 "minHeight": 1,
 "toolTipFontFamily": "Arial",
 "propagateClick": false,
 "toolTipTextShadowOpacity": 0,
 "playbackBarHeadBorderRadius": 0,
 "progressLeft": 0,
 "transitionDuration": 500,
 "paddingRight": 0,
 "playbackBarProgressOpacity": 1,
 "playbackBarBorderSize": 0,
 "playbackBarHeadBorderColor": "#000000",
 "playbackBarHeadBorderSize": 0,
 "minWidth": 1,
 "playbackBarBackgroundOpacity": 1,
 "toolTipShadowHorizontalLength": 0,
 "toolTipFontColor": "#606060",
 "toolTipShadowVerticalLength": 0,
 "vrPointerSelectionColor": "#FF6600",
 "playbackBarHeadBackgroundColor": [
  "#111111",
  "#666666"
 ],
 "class": "ViewerArea",
 "playbackBarHeadShadowColor": "#000000",
 "playbackBarHeadShadowVerticalLength": 0,
 "borderSize": 0,
 "progressRight": 0,
 "firstTransitionDuration": 0,
 "progressOpacity": 1,
 "toolTipBackgroundColor": "#F6F6F6",
 "vrPointerSelectionTime": 2000,
 "progressBarBackgroundColorDirection": "vertical",
 "progressBottom": 2,
 "progressHeight": 10,
 "playbackBarHeadShadow": true,
 "shadow": false,
 "playbackBarHeadBackgroundColorDirection": "vertical",
 "progressBackgroundOpacity": 1,
 "playbackBarProgressBackgroundColor": [
  "#3399FF"
 ],
 "playbackBarOpacity": 1,
 "toolTipPaddingRight": 6,
 "playbackBarHeadShadowOpacity": 0.7,
 "toolTipBorderSize": 1,
 "toolTipPaddingLeft": 6,
 "toolTipPaddingTop": 4,
 "vrPointerColor": "#FFFFFF",
 "toolTipDisplayTime": 600,
 "progressBarOpacity": 1,
 "playbackBarBorderColor": "#FFFFFF",
 "progressBorderSize": 0,
 "transitionMode": "blending",
 "displayTooltipInTouchScreens": true,
 "toolTipBorderRadius": 3,
 "borderRadius": 0,
 "paddingLeft": 0,
 "playbackBarProgressBackgroundColorRatios": [
  0
 ],
 "progressBorderRadius": 0,
 "playbackBarLeft": 0,
 "playbackBarHeadHeight": 15,
 "top": "5%",
 "playbackBarHeadShadowBlurRadius": 3,
 "progressBackgroundColorRatios": [
  0.01
 ],
 "bottom": "5%",
 "playbackBarHeadBackgroundColorRatios": [
  0,
  1
 ],
 "progressBarBorderColor": "#0066FF",
 "toolTipBorderColor": "#767676",
 "progressBarBackgroundColorRatios": [
  0
 ],
 "progressBackgroundColorDirection": "vertical",
 "toolTipShadowSpread": 0,
 "playbackBarHeadOpacity": 1,
 "playbackBarBottom": 0,
 "toolTipTextShadowColor": "#000000",
 "toolTipOpacity": 1,
 "toolTipShadowBlurRadius": 3,
 "progressBarBackgroundColor": [
  "#3399FF"
 ],
 "paddingTop": 0,
 "progressBorderColor": "#FFFFFF",
 "toolTipPaddingBottom": 4,
 "paddingBottom": 0,
 "toolTipFontSize": 12,
 "toolTipTextShadowBlurRadius": 3,
 "progressBackgroundColor": [
  "#FFFFFF"
 ],
 "click": "this.setComponentVisibility(this.ViewerAreaLabeled_89C27C2D_8643_DF28_41CC_82E4940CEC22, false, 0, null, null, false)",
 "playbackBarProgressBackgroundColorDirection": "vertical",
 "toolTipShadowColor": "#333333",
 "playbackBarBackgroundColor": [
  "#FFFFFF"
 ],
 "data": {
  "name": "map_besar"
 },
 "playbackBarHeight": 10,
 "playbackBarHeadShadowHorizontalLength": 0,
 "visible": false,
 "toolTipFontWeight": "normal",
 "playbackBarBackgroundColorDirection": "vertical",
 "playbackBarHeadWidth": 6,
 "playbackBarProgressBorderSize": 0,
 "playbackBarRight": 0
},
{
 "id": "veilPopupPanorama",
 "left": 0,
 "backgroundOpacity": 0.55,
 "right": 0,
 "borderRadius": 0,
 "paddingLeft": 0,
 "backgroundColorRatios": [
  0
 ],
 "propagateClick": false,
 "minHeight": 0,
 "top": 0,
 "paddingRight": 0,
 "bottom": 0,
 "backgroundColor": [
  "#000000"
 ],
 "minWidth": 0,
 "borderSize": 0,
 "class": "UIComponent",
 "paddingTop": 0,
 "backgroundColorDirection": "vertical",
 "paddingBottom": 0,
 "showEffect": {
  "class": "FadeInEffect",
  "duration": 350,
  "easing": "cubic_in_out"
 },
 "data": {
  "name": "UIComponent14812"
 },
 "shadow": false,
 "visible": false
},
{
 "id": "zoomImagePopupPanorama",
 "left": 0,
 "backgroundOpacity": 1,
 "right": 0,
 "borderRadius": 0,
 "paddingLeft": 0,
 "backgroundColorRatios": [],
 "propagateClick": false,
 "minHeight": 0,
 "top": 0,
 "paddingRight": 0,
 "bottom": 0,
 "backgroundColor": [],
 "minWidth": 0,
 "borderSize": 0,
 "class": "ZoomImage",
 "paddingTop": 0,
 "backgroundColorDirection": "vertical",
 "paddingBottom": 0,
 "scaleMode": "custom",
 "data": {
  "name": "ZoomImage14813"
 },
 "shadow": false,
 "visible": false
},
{
 "textDecoration": "none",
 "fontFamily": "Arial",
 "horizontalAlign": "center",
 "id": "closeButtonPopupPanorama",
 "backgroundOpacity": 0.3,
 "shadowColor": "#000000",
 "right": 10,
 "iconHeight": 20,
 "borderRadius": 0,
 "paddingLeft": 5,
 "iconColor": "#000000",
 "backgroundColorRatios": [
  0,
  0.1,
  1
 ],
 "propagateClick": false,
 "minHeight": 0,
 "top": 10,
 "verticalAlign": "middle",
 "rollOverIconColor": "#666666",
 "paddingRight": 5,
 "pressedIconColor": "#888888",
 "iconBeforeLabel": true,
 "backgroundColor": [
  "#DDDDDD",
  "#EEEEEE",
  "#FFFFFF"
 ],
 "borderColor": "#000000",
 "minWidth": 0,
 "mode": "push",
 "fontSize": "1.29vmin",
 "class": "CloseButton",
 "paddingTop": 5,
 "backgroundColorDirection": "vertical",
 "paddingBottom": 5,
 "label": "",
 "fontStyle": "normal",
 "borderSize": 0,
 "gap": 5,
 "layout": "horizontal",
 "showEffect": {
  "class": "FadeInEffect",
  "duration": 350,
  "easing": "cubic_in_out"
 },
 "iconLineWidth": 5,
 "data": {
  "name": "CloseButton14814"
 },
 "shadow": false,
 "iconWidth": 20,
 "visible": false,
 "shadowBlurRadius": 6,
 "shadowSpread": 1,
 "cursor": "hand",
 "fontColor": "#FFFFFF",
 "fontWeight": "normal"
},
{
 "toolTipBorderSize": 1,
 "horizontalAlign": "center",
 "maxHeight": 58,
 "maxWidth": 58,
 "id": "IconButton_995D995F_88CD_80C1_41D2_FA2933E02AEA",
 "backgroundOpacity": 0,
 "toolTipDisplayTime": 600,
 "width": 58,
 "toolTipPaddingTop": 4,
 "toolTipShadowOpacity": 1,
 "toolTipPaddingLeft": 6,
 "toolTipBorderRadius": 3,
 "borderRadius": 0,
 "toolTipFontStyle": "normal",
 "paddingLeft": 0,
 "minHeight": 1,
 "toolTipFontFamily": "Arial",
 "propagateClick": true,
 "toolTipTextShadowOpacity": 0,
 "verticalAlign": "middle",
 "paddingRight": 0,
 "height": 58,
 "toolTipBorderColor": "#767676",
 "minWidth": 1,
 "mode": "toggle",
 "toolTipShadowHorizontalLength": 0,
 "toolTipShadowSpread": 0,
 "toolTipShadowBlurRadius": 3,
 "toolTipBackgroundColor": "#F6F6F6",
 "class": "IconButton",
 "toolTipTextShadowColor": "#000000",
 "toolTipOpacity": 1,
 "toolTipFontColor": "#606060",
 "toolTipShadowVerticalLength": 0,
 "paddingTop": 0,
 "pressedIconURL": "skin/IconButton_995D995F_88CD_80C1_41D2_FA2933E02AEA_pressed.png",
 "toolTipPaddingBottom": 4,
 "paddingBottom": 0,
 "toolTipFontSize": 12,
 "borderSize": 0,
 "toolTipTextShadowBlurRadius": 3,
 "toolTipShadowColor": "#333333",
 "iconURL": "skin/IconButton_995D995F_88CD_80C1_41D2_FA2933E02AEA.png",
 "transparencyActive": true,
 "shadow": false,
 "toolTipFontWeight": "normal",
 "data": {
  "name": "IconButton FULLSCREEN"
 },
 "pressedRollOverIconURL": "skin/IconButton_995D995F_88CD_80C1_41D2_FA2933E02AEA_pressed_rollover.png",
 "cursor": "hand",
 "toolTip": "Mode Full Screen",
 "toolTipPaddingRight": 6
},
{
 "toolTipBorderSize": 1,
 "horizontalAlign": "center",
 "maxHeight": 58,
 "maxWidth": 58,
 "id": "IconButton_995DF95F_88CD_80C1_41BA_9B28D2BDED48",
 "backgroundOpacity": 0,
 "toolTipDisplayTime": 600,
 "width": 58,
 "toolTipPaddingTop": 4,
 "toolTipShadowOpacity": 1,
 "toolTipPaddingLeft": 6,
 "toolTipBorderRadius": 3,
 "borderRadius": 0,
 "toolTipFontStyle": "normal",
 "paddingLeft": 0,
 "minHeight": 1,
 "toolTipFontFamily": "Arial",
 "propagateClick": true,
 "toolTipTextShadowOpacity": 0,
 "verticalAlign": "middle",
 "paddingRight": 0,
 "height": 58,
 "toolTipBorderColor": "#767676",
 "minWidth": 1,
 "mode": "toggle",
 "toolTipShadowHorizontalLength": 0,
 "toolTipShadowSpread": 0,
 "toolTipShadowBlurRadius": 3,
 "toolTipBackgroundColor": "#F6F6F6",
 "class": "IconButton",
 "toolTipTextShadowColor": "#000000",
 "toolTipOpacity": 1,
 "toolTipFontColor": "#606060",
 "toolTipShadowVerticalLength": 0,
 "paddingTop": 0,
 "pressedIconURL": "skin/IconButton_995DF95F_88CD_80C1_41BA_9B28D2BDED48_pressed.png",
 "toolTipPaddingBottom": 4,
 "paddingBottom": 0,
 "toolTipFontSize": 12,
 "borderSize": 0,
 "toolTipTextShadowBlurRadius": 3,
 "toolTipShadowColor": "#333333",
 "iconURL": "skin/IconButton_995DF95F_88CD_80C1_41BA_9B28D2BDED48.png",
 "transparencyActive": true,
 "shadow": false,
 "toolTipFontWeight": "normal",
 "data": {
  "name": "IconButton MUTE"
 },
 "pressedRollOverIconURL": "skin/IconButton_995DF95F_88CD_80C1_41BA_9B28D2BDED48_pressed_rollover.png",
 "cursor": "hand",
 "toolTip": "Tombol Volume",
 "toolTipPaddingRight": 6
},
{
 "useHandCursor": true,
 "maps": [
  {
   "image": {
    "levels": [
     {
      "url": "media/panorama_732897FE_795A_1EF2_41D2_232B328B8366_0_HS_0_0_0_map.gif",
      "width": 36,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ],
    "class": "ImageResource"
   },
   "yaw": -23.54,
   "hfov": 8.56,
   "class": "HotspotPanoramaOverlayMap",
   "pitch": -8.99
  }
 ],
 "areas": [
  {
   "click": "this.startPanoramaWithCamera(this.panorama_76DBDE64_7966_1116_41DE_3E095CADAC22, this.camera_E7B69696_FCC9_C139_41E0_D55369E26384); this.mainPlayList.set('selectedIndex', 1)",
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "rollOverDisplay": false,
 "enabledInCardboard": true,
 "items": [
  {
   "class": "HotspotPanoramaOverlayImage",
   "image": "this.AnimatedImageResource_635DAFD9_795E_2F3E_41D6_CA74B5B0B269",
   "pitch": -8.99,
   "yaw": -23.54,
   "hfov": 8.56,
   "distance": 100
  }
 ],
 "id": "overlay_68329017_797E_1132_41D9_4A43DED4B69B",
 "data": {
  "label": "Circle Arrow 02b"
 },
 "class": "HotspotPanoramaOverlay"
},
{
 "useHandCursor": true,
 "maps": [
  {
   "image": {
    "levels": [
     {
      "url": "media/panorama_732897FE_795A_1EF2_41D2_232B328B8366_0_HS_1_0_0_map.gif",
      "width": 36,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ],
    "class": "ImageResource"
   },
   "yaw": 155.92,
   "hfov": 8.41,
   "class": "HotspotPanoramaOverlayMap",
   "pitch": -13.94
  }
 ],
 "areas": [
  {
   "click": "this.startPanoramaWithCamera(this.panorama_73259445_795E_1116_41DB_B4DF38EAD57B, this.camera_E7BA36AD_FCC9_C16B_41ED_5C6BEB2952E5); this.mainPlayList.set('selectedIndex', 3)",
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "rollOverDisplay": false,
 "enabledInCardboard": true,
 "items": [
  {
   "class": "HotspotPanoramaOverlayImage",
   "image": "this.AnimatedImageResource_635C5FDA_795E_2F33_41D7_4B6062A03CFE",
   "pitch": -13.94,
   "yaw": 155.92,
   "hfov": 8.41,
   "distance": 100
  }
 ],
 "id": "overlay_6818F1F7_797E_32F2_41BE_FF50D45EF3A8",
 "data": {
  "label": "Circle Arrow 02b"
 },
 "class": "HotspotPanoramaOverlay"
},
{
 "useHandCursor": true,
 "maps": [
  {
   "image": {
    "levels": [
     {
      "url": "media/panorama_732897FE_795A_1EF2_41D2_232B328B8366_0_HS_2_0_0_map.gif",
      "width": 27,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ],
    "class": "ImageResource"
   },
   "yaw": 63.98,
   "hfov": 7.87,
   "class": "HotspotPanoramaOverlayMap",
   "pitch": 0.34
  }
 ],
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "toolTip": "Area Gedung C, Gedung D, Gedung E, Gedung J",
   "mapColor": "#FF0000"
  }
 ],
 "rollOverDisplay": false,
 "enabledInCardboard": true,
 "items": [
  {
   "yaw": 63.98,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 50,
   "image": {
    "levels": [
     {
      "url": "media/panorama_732897FE_795A_1EF2_41D2_232B328B8366_0_HS_2_0.png",
      "width": 260,
      "class": "ImageResourceLevel",
      "height": 154
     }
    ],
    "class": "ImageResource"
   },
   "pitch": 0.34,
   "hfov": 7.87
  }
 ],
 "id": "overlay_937CDF8B_864E_D9E8_41DD_D1826AB3A649",
 "data": {
  "label": "Image"
 },
 "class": "HotspotPanoramaOverlay"
},
{
 "useHandCursor": true,
 "maps": [
  {
   "image": {
    "levels": [
     {
      "url": "media/panorama_732C3B40_795E_770E_41CC_1473FC0A1A20_0_HS_0_0_0_map.gif",
      "width": 36,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ],
    "class": "ImageResource"
   },
   "yaw": 55.11,
   "hfov": 7.46,
   "class": "HotspotPanoramaOverlayMap",
   "pitch": -7.95
  }
 ],
 "areas": [
  {
   "click": "this.startPanoramaWithCamera(this.panorama_732C4028_795E_111F_41D2_D52E4FD149C5, this.camera_E4224599_FCC9_C32A_41DA_504F94E6AB35); this.mainPlayList.set('selectedIndex', 4)",
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "rollOverDisplay": false,
 "enabledInCardboard": true,
 "items": [
  {
   "class": "HotspotPanoramaOverlayImage",
   "image": "this.AnimatedImageResource_689B0D3C_799B_88D7_41DC_BB30D4A29647",
   "pitch": -7.95,
   "yaw": 55.11,
   "hfov": 7.46,
   "distance": 100
  }
 ],
 "id": "overlay_684C4536_797A_1373_41A7_98C1BBB267FD",
 "data": {
  "label": "Circle Arrow 02b"
 },
 "class": "HotspotPanoramaOverlay"
},
{
 "useHandCursor": true,
 "maps": [
  {
   "image": {
    "levels": [
     {
      "url": "media/panorama_732C3B40_795E_770E_41CC_1473FC0A1A20_0_HS_1_0_0_map.gif",
      "width": 36,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ],
    "class": "ImageResource"
   },
   "yaw": 168.34,
   "hfov": 8.14,
   "class": "HotspotPanoramaOverlayMap",
   "pitch": -20.06
  }
 ],
 "areas": [
  {
   "click": "this.startPanoramaWithCamera(this.panorama_7329E6F5_795E_3EF6_41D8_241E9964F41D, this.camera_E42A45B0_FCC9_C379_41E6_27C8F5E3AF7A); this.mainPlayList.set('selectedIndex', 6)",
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "rollOverDisplay": false,
 "enabledInCardboard": true,
 "items": [
  {
   "class": "HotspotPanoramaOverlayImage",
   "image": "this.AnimatedImageResource_635CBFDC_795E_2F36_41CC_CDE612ED63E9",
   "pitch": -20.06,
   "yaw": 168.34,
   "hfov": 8.14,
   "distance": 100
  }
 ],
 "id": "overlay_6AE09342_797A_1713_41D3_2D641E961946",
 "data": {
  "label": "Circle Arrow 02b"
 },
 "class": "HotspotPanoramaOverlay"
},
{
 "useHandCursor": true,
 "maps": [
  {
   "image": {
    "levels": [
     {
      "url": "media/panorama_732A663F_795A_1172_41DA_08FB976B5F29_0_HS_3_1_0_map.gif",
      "width": 82,
      "class": "ImageResourceLevel",
      "height": 200
     }
    ],
    "class": "ImageResource"
   },
   "yaw": 139.6,
   "hfov": 20.02,
   "class": "HotspotPanoramaOverlayMap",
   "pitch": -6.07
  }
 ],
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "rollOverDisplay": true,
 "enabledInCardboard": true,
 "items": [
  {
   "yaw": 139.6,
   "class": "HotspotPanoramaOverlayImage",
   "roll": 0,
   "distance": 50,
   "image": {
    "levels": [
     {
      "url": "media/panorama_732A663F_795A_1172_41DA_08FB976B5F29_0_HS_3_0.png",
      "width": 668,
      "class": "ImageResourceLevel",
      "height": 1629
     }
    ],
    "class": "ImageResource"
   },
   "pitch": -6.07,
   "hfov": 20.02
  }
 ],
 "id": "overlay_E6950FD0_F022_BC46_41E1_E6C5FEA3F2FD",
 "data": {
  "label": "Polygon"
 },
 "class": "HotspotPanoramaOverlay"
},
{
 "useHandCursor": true,
 "maps": [
  {
   "image": {
    "levels": [
     {
      "url": "media/panorama_732A663F_795A_1172_41DA_08FB976B5F29_0_HS_0_0_0_map.gif",
      "width": 36,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ],
    "class": "ImageResource"
   },
   "yaw": 2.15,
   "hfov": 12.53,
   "class": "HotspotPanoramaOverlayMap",
   "pitch": 2.96
  }
 ],
 "areas": [
  {
   "click": "this.startPanoramaWithCamera(this.panorama_733B1881_795A_310E_41D0_71EE0B4E7C7D, this.camera_E74BE709_FCC9_CF2A_41E3_56866A877D72); this.mainPlayList.set('selectedIndex', 12)",
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "rollOverDisplay": false,
 "enabledInCardboard": true,
 "items": [
  {
   "class": "HotspotPanoramaOverlayImage",
   "image": "this.AnimatedImageResource_96EA44CE_8644_A4F2_41CF_9897DDF02702",
   "pitch": 2.96,
   "yaw": 2.15,
   "hfov": 12.53,
   "distance": 100
  }
 ],
 "id": "overlay_8940EA49_864C_AFF1_41D8_B4C4C568CBE3",
 "data": {
  "label": "Circle Arrow 02b"
 },
 "class": "HotspotPanoramaOverlay"
},
{
 "useHandCursor": true,
 "maps": [
  {
   "image": {
    "levels": [
     {
      "url": "media/panorama_732A663F_795A_1172_41DA_08FB976B5F29_0_HS_1_0_0_map.gif",
      "width": 16,
      "class": "ImageResourceLevel",
      "height": 17
     }
    ],
    "class": "ImageResource"
   },
   "yaw": -31.31,
   "hfov": 3.44,
   "class": "HotspotPanoramaOverlayMap",
   "pitch": -0.73
  }
 ],
 "areas": [
  {
   "click": "this.startPanoramaWithCamera(this.panorama_7339EA8B_795A_1112_41D9_B4821535CB6C, this.camera_E77CE720_FCC9_CF19_41EB_4EBB47D271CE); this.mainPlayList.set('selectedIndex', 13)",
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "rollOverDisplay": false,
 "enabledInCardboard": true,
 "items": [
  {
   "yaw": -31.31,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 50,
   "image": {
    "levels": [
     {
      "url": "media/panorama_732A663F_795A_1172_41DA_08FB976B5F29_0_HS_1_0.png",
      "width": 113,
      "class": "ImageResourceLevel",
      "height": 126
     }
    ],
    "class": "ImageResource"
   },
   "pitch": -0.73,
   "hfov": 3.44
  }
 ],
 "id": "overlay_89AD2BF2_8643_EC92_41D5_B447BE9611BF",
 "data": {
  "label": "Image"
 },
 "class": "HotspotPanoramaOverlay"
},
{
 "useHandCursor": true,
 "maps": [
  {
   "image": {
    "levels": [
     {
      "url": "media/panorama_732A663F_795A_1172_41DA_08FB976B5F29_0_HS_2_0_0_map.gif",
      "width": 16,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ],
    "class": "ImageResource"
   },
   "yaw": 138.95,
   "hfov": 5.8,
   "class": "HotspotPanoramaOverlayMap",
   "pitch": 4.18
  }
 ],
 "areas": [
  {
   "click": "this.startPanoramaWithCamera(this.panorama_73C3C913_795A_1332_418B_6DB82AA86B9A, this.camera_E74496F3_FCC9_CEFF_41D1_C562A2CFB959); this.mainPlayList.set('selectedIndex', 10)",
   "class": "HotspotPanoramaOverlayArea",
   "toolTip": "Loket Administrasi Dekanat Gedung A",
   "mapColor": "#FF0000"
  }
 ],
 "rollOverDisplay": false,
 "enabledInCardboard": true,
 "items": [
  {
   "yaw": 138.95,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 50,
   "image": {
    "levels": [
     {
      "url": "media/panorama_732A663F_795A_1172_41DA_08FB976B5F29_0_HS_2_0.png",
      "width": 192,
      "class": "ImageResourceLevel",
      "height": 203
     }
    ],
    "class": "ImageResource"
   },
   "pitch": 4.18,
   "hfov": 5.8
  }
 ],
 "id": "overlay_955BD558_86DE_7862_4180_B86C82E09447",
 "data": {
  "label": "Image"
 },
 "class": "HotspotPanoramaOverlay"
},
{
 "useHandCursor": true,
 "map": {
  "width": 115.82,
  "x": 5469.35,
  "height": 130.81,
  "offsetX": 0,
  "image": {
   "levels": [
    {
     "url": "media/map_968B4330_867E_E938_41D3_3E0E0053A7B8_HS_0_map.gif",
     "width": 16,
     "class": "ImageResourceLevel",
     "height": 18
    }
   ],
   "class": "ImageResource"
  },
  "offsetY": 0,
  "class": "HotspotMapOverlayMap",
  "y": 4770.17
 },
 "image": {
  "x": 5464.04,
  "y": 4765.74,
  "class": "HotspotMapOverlayImage",
  "width": 115.82,
  "image": {
   "levels": [
    {
     "url": "media/map_968B4330_867E_E938_41D3_3E0E0053A7B8_HS_0.png",
     "width": 47,
     "class": "ImageResourceLevel",
     "height": 54
    }
   ],
   "class": "ImageResource"
  },
  "height": 130.81
 },
 "areas": [
  {
   "click": "this.mainPlayList.set('selectedIndex', 0)",
   "class": "HotspotMapOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "rollOverDisplay": false,
 "id": "overlay_8AF6F1FB_86BE_9826_41DF_680BEA8B32BD",
 "data": {
  "label": "Image"
 },
 "class": "AreaHotspotMapOverlay"
},
{
 "useHandCursor": true,
 "map": {
  "width": 115.82,
  "x": 5468.47,
  "height": 130.81,
  "offsetX": 0,
  "image": {
   "levels": [
    {
     "url": "media/map_968B4330_867E_E938_41D3_3E0E0053A7B8_HS_1_map.gif",
     "width": 16,
     "class": "ImageResourceLevel",
     "height": 18
    }
   ],
   "class": "ImageResource"
  },
  "offsetY": 0,
  "class": "HotspotMapOverlayMap",
  "y": 4481.83
 },
 "image": {
  "x": 5463.15,
  "y": 4477.41,
  "class": "HotspotMapOverlayImage",
  "width": 115.82,
  "image": {
   "levels": [
    {
     "url": "media/map_968B4330_867E_E938_41D3_3E0E0053A7B8_HS_1.png",
     "width": 47,
     "class": "ImageResourceLevel",
     "height": 54
    }
   ],
   "class": "ImageResource"
  },
  "height": 130.81
 },
 "areas": [
  {
   "click": "this.mainPlayList.set('selectedIndex', 1)",
   "class": "HotspotMapOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "rollOverDisplay": false,
 "id": "overlay_8B86BCEE_86BD_883E_41D8_841EC407194A",
 "data": {
  "label": "Image"
 },
 "class": "AreaHotspotMapOverlay"
},
{
 "useHandCursor": true,
 "map": {
  "width": 115.82,
  "x": 5469.35,
  "height": 130.81,
  "offsetX": 0,
  "image": {
   "levels": [
    {
     "url": "media/map_968B4330_867E_E938_41D3_3E0E0053A7B8_HS_2_map.gif",
     "width": 16,
     "class": "ImageResourceLevel",
     "height": 18
    }
   ],
   "class": "ImageResource"
  },
  "offsetY": 0,
  "class": "HotspotMapOverlayMap",
  "y": 3664.66
 },
 "image": {
  "x": 5464.04,
  "y": 3660.23,
  "class": "HotspotMapOverlayImage",
  "width": 115.82,
  "image": {
   "levels": [
    {
     "url": "media/map_968B4330_867E_E938_41D3_3E0E0053A7B8_HS_2.png",
     "width": 47,
     "class": "ImageResourceLevel",
     "height": 54
    }
   ],
   "class": "ImageResource"
  },
  "height": 130.81
 },
 "areas": [
  {
   "click": "this.mainPlayList.set('selectedIndex', 2)",
   "class": "HotspotMapOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "rollOverDisplay": false,
 "id": "overlay_8A30A893_86BD_88E6_41CC_EE41C868D6C1",
 "data": {
  "label": "Image"
 },
 "class": "AreaHotspotMapOverlay"
},
{
 "useHandCursor": true,
 "map": {
  "width": 115.82,
  "x": 5470.24,
  "height": 130.81,
  "offsetX": 0,
  "image": {
   "levels": [
    {
     "url": "media/map_968B4330_867E_E938_41D3_3E0E0053A7B8_HS_3_map.gif",
     "width": 16,
     "class": "ImageResourceLevel",
     "height": 18
    }
   ],
   "class": "ImageResource"
  },
  "offsetY": 0,
  "class": "HotspotMapOverlayMap",
  "y": 2569.34
 },
 "image": {
  "x": 5464.48,
  "y": 2564.91,
  "class": "HotspotMapOverlayImage",
  "width": 115.82,
  "image": {
   "levels": [
    {
     "url": "media/map_968B4330_867E_E938_41D3_3E0E0053A7B8_HS_3.png",
     "width": 47,
     "class": "ImageResourceLevel",
     "height": 54
    }
   ],
   "class": "ImageResource"
  },
  "height": 130.81
 },
 "areas": [
  {
   "click": "this.mainPlayList.set('selectedIndex', 3)",
   "class": "HotspotMapOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "rollOverDisplay": false,
 "id": "overlay_8BF835D7_86C2_B86E_41CB_E391DC95FF32",
 "data": {
  "label": "Image"
 },
 "class": "AreaHotspotMapOverlay"
},
{
 "useHandCursor": true,
 "map": {
  "width": 115.82,
  "x": 5496.37,
  "height": 130.81,
  "offsetX": 0,
  "image": {
   "levels": [
    {
     "url": "media/map_968B4330_867E_E938_41D3_3E0E0053A7B8_HS_4_map.gif",
     "width": 16,
     "class": "ImageResourceLevel",
     "height": 18
    }
   ],
   "class": "ImageResource"
  },
  "offsetY": 0,
  "class": "HotspotMapOverlayMap",
  "y": 1982.48
 },
 "image": {
  "x": 5490.61,
  "y": 1978.05,
  "class": "HotspotMapOverlayImage",
  "width": 115.82,
  "image": {
   "levels": [
    {
     "url": "media/map_968B4330_867E_E938_41D3_3E0E0053A7B8_HS_4.png",
     "width": 47,
     "class": "ImageResourceLevel",
     "height": 54
    }
   ],
   "class": "ImageResource"
  },
  "height": 130.81
 },
 "areas": [
  {
   "click": "this.mainPlayList.set('selectedIndex', 4)",
   "class": "HotspotMapOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "rollOverDisplay": false,
 "id": "overlay_8BDDB7D1_86C3_9862_41AE_DE6E25461693",
 "data": {
  "label": "Image"
 },
 "class": "AreaHotspotMapOverlay"
},
{
 "useHandCursor": true,
 "map": {
  "width": 115.82,
  "x": 5483.08,
  "height": 130.81,
  "offsetX": 0,
  "image": {
   "levels": [
    {
     "url": "media/map_968B4330_867E_E938_41D3_3E0E0053A7B8_HS_5_map.gif",
     "width": 16,
     "class": "ImageResourceLevel",
     "height": 18
    }
   ],
   "class": "ImageResource"
  },
  "offsetY": 0,
  "class": "HotspotMapOverlayMap",
  "y": 1579.43
 },
 "image": {
  "x": 5477.77,
  "y": 1575,
  "class": "HotspotMapOverlayImage",
  "width": 115.82,
  "image": {
   "levels": [
    {
     "url": "media/map_968B4330_867E_E938_41D3_3E0E0053A7B8_HS_5.png",
     "width": 47,
     "class": "ImageResourceLevel",
     "height": 54
    }
   ],
   "class": "ImageResource"
  },
  "height": 130.81
 },
 "areas": [
  {
   "click": "this.mainPlayList.set('selectedIndex', 5)",
   "class": "HotspotMapOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "rollOverDisplay": false,
 "id": "overlay_8A36AE74_86C2_8821_41AE_AD0882BA6A6D",
 "data": {
  "label": "Image"
 },
 "class": "AreaHotspotMapOverlay"
},
{
 "useHandCursor": true,
 "map": {
  "width": 115.82,
  "x": 4894.42,
  "height": 130.81,
  "offsetX": 0,
  "image": {
   "levels": [
    {
     "url": "media/map_968B4330_867E_E938_41D3_3E0E0053A7B8_HS_6_map.gif",
     "width": 16,
     "class": "ImageResourceLevel",
     "height": 18
    }
   ],
   "class": "ImageResource"
  },
  "offsetY": 0,
  "class": "HotspotMapOverlayMap",
  "y": 1576.33
 },
 "image": {
  "x": 4889.11,
  "y": 1571.9,
  "class": "HotspotMapOverlayImage",
  "width": 115.82,
  "image": {
   "levels": [
    {
     "url": "media/map_968B4330_867E_E938_41D3_3E0E0053A7B8_HS_6.png",
     "width": 47,
     "class": "ImageResourceLevel",
     "height": 54
    }
   ],
   "class": "ImageResource"
  },
  "height": 130.81
 },
 "areas": [
  {
   "click": "this.mainPlayList.set('selectedIndex', 6)",
   "class": "HotspotMapOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "rollOverDisplay": false,
 "id": "overlay_8A606ACC_86C2_8862_41C5_317E8F31F303",
 "data": {
  "label": "Image"
 },
 "class": "AreaHotspotMapOverlay"
},
{
 "useHandCursor": true,
 "map": {
  "width": 115.82,
  "x": 4212.31,
  "height": 130.81,
  "offsetX": 0,
  "image": {
   "levels": [
    {
     "url": "media/map_968B4330_867E_E938_41D3_3E0E0053A7B8_HS_7_map.gif",
     "width": 16,
     "class": "ImageResourceLevel",
     "height": 18
    }
   ],
   "class": "ImageResource"
  },
  "offsetY": 0,
  "class": "HotspotMapOverlayMap",
  "y": 1576.33
 },
 "image": {
  "x": 4206.99,
  "y": 1571.9,
  "class": "HotspotMapOverlayImage",
  "width": 115.82,
  "image": {
   "levels": [
    {
     "url": "media/map_968B4330_867E_E938_41D3_3E0E0053A7B8_HS_7.png",
     "width": 47,
     "class": "ImageResourceLevel",
     "height": 54
    }
   ],
   "class": "ImageResource"
  },
  "height": 130.81
 },
 "areas": [
  {
   "click": "this.mainPlayList.set('selectedIndex', 7)",
   "class": "HotspotMapOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "rollOverDisplay": false,
 "id": "overlay_8BCBF555_86C2_B862_41DB_F2F9E23733CF",
 "data": {
  "label": "Image"
 },
 "class": "AreaHotspotMapOverlay"
},
{
 "useHandCursor": true,
 "map": {
  "width": 115.82,
  "x": 3473.05,
  "height": 130.81,
  "offsetX": 0,
  "image": {
   "levels": [
    {
     "url": "media/map_968B4330_867E_E938_41D3_3E0E0053A7B8_HS_8_map.gif",
     "width": 16,
     "class": "ImageResourceLevel",
     "height": 18
    }
   ],
   "class": "ImageResource"
  },
  "offsetY": 0,
  "class": "HotspotMapOverlayMap",
  "y": 1579.87
 },
 "image": {
  "x": 3467.73,
  "y": 1575.44,
  "class": "HotspotMapOverlayImage",
  "width": 115.82,
  "image": {
   "levels": [
    {
     "url": "media/map_968B4330_867E_E938_41D3_3E0E0053A7B8_HS_8.png",
     "width": 47,
     "class": "ImageResourceLevel",
     "height": 54
    }
   ],
   "class": "ImageResource"
  },
  "height": 130.81
 },
 "areas": [
  {
   "click": "this.mainPlayList.set('selectedIndex', 8)",
   "class": "HotspotMapOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "rollOverDisplay": false,
 "id": "overlay_8ADEAF82_86C6_88E6_41B1_C0D290E5EE79",
 "data": {
  "label": "Image"
 },
 "class": "AreaHotspotMapOverlay"
},
{
 "useHandCursor": true,
 "map": {
  "width": 115.82,
  "x": 3481.02,
  "height": 130.81,
  "offsetX": 0,
  "image": {
   "levels": [
    {
     "url": "media/map_968B4330_867E_E938_41D3_3E0E0053A7B8_HS_9_map.gif",
     "width": 16,
     "class": "ImageResourceLevel",
     "height": 18
    }
   ],
   "class": "ImageResource"
  },
  "offsetY": 0,
  "class": "HotspotMapOverlayMap",
  "y": 1304.38
 },
 "image": {
  "x": 3475.71,
  "y": 1299.95,
  "class": "HotspotMapOverlayImage",
  "width": 115.82,
  "image": {
   "levels": [
    {
     "url": "media/map_968B4330_867E_E938_41D3_3E0E0053A7B8_HS_9.png",
     "width": 47,
     "class": "ImageResourceLevel",
     "height": 54
    }
   ],
   "class": "ImageResource"
  },
  "height": 130.81
 },
 "areas": [
  {
   "click": "this.mainPlayList.set('selectedIndex', 10)",
   "class": "HotspotMapOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "rollOverDisplay": false,
 "id": "overlay_8A3B9C44_86C6_8862_41D4_8056BF0DBDCE",
 "data": {
  "label": "Image"
 },
 "class": "AreaHotspotMapOverlay"
},
{
 "useHandCursor": true,
 "maps": [
  {
   "image": {
    "levels": [
     {
      "url": "media/panorama_733590C3_795E_F112_41B8_CB3EED805644_0_HS_0_0_0_map.gif",
      "width": 36,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ],
    "class": "ImageResource"
   },
   "yaw": -11.67,
   "hfov": 8.41,
   "class": "HotspotPanoramaOverlayMap",
   "pitch": -13.93
  }
 ],
 "areas": [
  {
   "click": "this.startPanoramaWithCamera(this.panorama_7337AB58_795E_173E_41D0_979CD2C06DC4, this.camera_E7AFC6C4_FCC9_C119_41D7_C7D64884D64E); this.mainPlayList.set('selectedIndex', 8)",
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "rollOverDisplay": false,
 "enabledInCardboard": true,
 "items": [
  {
   "class": "HotspotPanoramaOverlayImage",
   "image": "this.AnimatedImageResource_635CAFDD_795E_2F36_41D2_BEB0E88516D2",
   "pitch": -13.93,
   "yaw": -11.67,
   "hfov": 8.41,
   "distance": 100
  }
 ],
 "id": "overlay_6820DD75_7966_F3F6_41CA_314629390F58",
 "data": {
  "label": "Circle Arrow 02b"
 },
 "class": "HotspotPanoramaOverlay"
},
{
 "useHandCursor": true,
 "maps": [
  {
   "image": {
    "levels": [
     {
      "url": "media/panorama_733590C3_795E_F112_41B8_CB3EED805644_0_HS_1_0_0_map.gif",
      "width": 36,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ],
    "class": "ImageResource"
   },
   "yaw": 167.75,
   "hfov": 8.48,
   "class": "HotspotPanoramaOverlayMap",
   "pitch": -11.93
  }
 ],
 "areas": [
  {
   "click": "this.startPanoramaWithCamera(this.panorama_7329E6F5_795E_3EF6_41D8_241E9964F41D, this.camera_E75276DC_FCC9_C129_41D0_EB3166FEA1B2); this.mainPlayList.set('selectedIndex', 6)",
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "rollOverDisplay": false,
 "enabledInCardboard": true,
 "items": [
  {
   "class": "HotspotPanoramaOverlayImage",
   "image": "this.AnimatedImageResource_635F5FDD_795E_2F36_41D9_85312EC9FD0C",
   "pitch": -11.93,
   "yaw": 167.75,
   "hfov": 8.48,
   "distance": 100
  }
 ],
 "id": "overlay_6B75F511_7966_330E_41C1_69FB2EAB4368",
 "data": {
  "label": "Circle Arrow 02b"
 },
 "class": "HotspotPanoramaOverlay"
},
{
 "useHandCursor": true,
 "maps": [
  {
   "image": {
    "levels": [
     {
      "url": "media/panorama_7339EA8B_795A_1112_41D9_B4821535CB6C_0_HS_0_0_0_map.gif",
      "width": 18,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ],
    "class": "ImageResource"
   },
   "yaw": 2.65,
   "hfov": 5.64,
   "class": "HotspotPanoramaOverlayMap",
   "pitch": -2.92
  }
 ],
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "toolTip": "Parkiran Khusus Karyawan/Staff FKIP Universitas Lampung",
   "mapColor": "#FF0000"
  }
 ],
 "rollOverDisplay": false,
 "enabledInCardboard": true,
 "items": [
  {
   "yaw": 2.65,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 50,
   "image": {
    "levels": [
     {
      "url": "media/panorama_7339EA8B_795A_1112_41D9_B4821535CB6C_0_HS_0_0.png",
      "width": 186,
      "class": "ImageResourceLevel",
      "height": 158
     }
    ],
    "class": "ImageResource"
   },
   "pitch": -2.92,
   "hfov": 5.64
  }
 ],
 "id": "overlay_89BD788C_8644_AB76_4195_4E1FB4830A3A",
 "data": {
  "label": "Image"
 },
 "class": "HotspotPanoramaOverlay"
},
{
 "useHandCursor": true,
 "maps": [
  {
   "image": {
    "levels": [
     {
      "url": "media/panorama_7339EA8B_795A_1112_41D9_B4821535CB6C_0_HS_1_0_0_map.gif",
      "width": 16,
      "class": "ImageResourceLevel",
      "height": 17
     }
    ],
    "class": "ImageResource"
   },
   "yaw": 167.2,
   "hfov": 3.44,
   "class": "HotspotPanoramaOverlayMap",
   "pitch": 1.49
  }
 ],
 "areas": [
  {
   "click": "this.startPanoramaWithCamera(this.panorama_732A663F_795A_1172_41DA_08FB976B5F29, this.camera_E7C9560C_FCC9_C129_41DB_319FDB58F923); this.mainPlayList.set('selectedIndex', 11)",
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "rollOverDisplay": false,
 "enabledInCardboard": true,
 "items": [
  {
   "yaw": 167.2,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 50,
   "image": {
    "levels": [
     {
      "url": "media/panorama_7339EA8B_795A_1112_41D9_B4821535CB6C_0_HS_1_0.png",
      "width": 113,
      "class": "ImageResourceLevel",
      "height": 126
     }
    ],
    "class": "ImageResource"
   },
   "pitch": 1.49,
   "hfov": 3.44
  }
 ],
 "id": "overlay_96DAD402_8644_9B72_41D4_5BA2CCA6E182",
 "data": {
  "label": "Image"
 },
 "class": "HotspotPanoramaOverlay"
},
{
 "useHandCursor": true,
 "maps": [
  {
   "image": {
    "levels": [
     {
      "url": "media/panorama_730DE196_795A_3333_41DD_463039028651_1_HS_0_0_0_map.gif",
      "width": 36,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ],
    "class": "ImageResource"
   },
   "yaw": 171.17,
   "hfov": 8.39,
   "class": "HotspotPanoramaOverlayMap",
   "pitch": -14.45
  }
 ],
 "areas": [
  {
   "click": "this.startPanoramaWithCamera(this.panorama_76DBDE64_7966_1116_41DE_3E095CADAC22, this.camera_E430256C_FCC9_C3E9_41EA_AB82DF18DF64); this.mainPlayList.set('selectedIndex', 1)",
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "rollOverDisplay": false,
 "enabledInCardboard": true,
 "items": [
  {
   "class": "HotspotPanoramaOverlayImage",
   "image": "this.AnimatedImageResource_6B5BA805_797E_3116_41D9_336B1C51E842",
   "pitch": -14.45,
   "yaw": 171.17,
   "hfov": 8.39,
   "distance": 100
  }
 ],
 "id": "overlay_69932A6F_796A_1112_41C9_9F6D384F1E64",
 "data": {
  "label": "Circle Arrow 02b"
 },
 "class": "HotspotPanoramaOverlay"
},
{
 "useHandCursor": true,
 "maps": [
  {
   "image": {
    "levels": [
     {
      "url": "media/panorama_730DE196_795A_3333_41DD_463039028651_0_HS_1_0_0_map.gif",
      "width": 16,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ],
    "class": "ImageResource"
   },
   "yaw": -86.07,
   "hfov": 10.31,
   "class": "HotspotPanoramaOverlayMap",
   "pitch": 28.47
  }
 ],
 "areas": [
  {
   "click": "this.showPopupPanoramaOverlay(this.popup_9E883B06_84F5_E1E2_41B9_DB8E7213529B, {'pressedBackgroundOpacity':0.3,'rollOverBackgroundColor':['#DDDDDD','#EEEEEE','#FFFFFF'],'pressedIconColor':'#888888','rollOverBorderSize':0,'backgroundOpacity':0.3,'iconWidth':20,'borderSize':0,'pressedBackgroundColor':['#DDDDDD','#EEEEEE','#FFFFFF'],'iconHeight':20,'paddingBottom':5,'pressedBorderColor':'#000000','rollOverBackgroundColorDirection':'vertical','backgroundColorDirection':'vertical','iconColor':'#000000','rollOverBackgroundColorRatios':[0,0.09803921568627451,1],'paddingLeft':5,'pressedIconLineWidth':5,'pressedBorderSize':0,'rollOverBorderColor':'#000000','iconLineWidth':5,'rollOverBackgroundOpacity':0.3,'backgroundColorRatios':[0,0.09803921568627451,1],'rollOverIconHeight':20,'rollOverIconColor':'#666666','rollOverIconWidth':20,'pressedBackgroundColorDirection':'vertical','pressedIconWidth':20,'pressedIconHeight':20,'paddingRight':5,'pressedBackgroundColorRatios':[0,0.09803921568627451,1],'paddingTop':5,'rollOverIconLineWidth':5,'backgroundColor':['#DDDDDD','#EEEEEE','#FFFFFF'],'borderColor':'#000000'}, this.ImageResource_9E7EC8FA_84F7_6022_41E0_59ED03396337, null, null, null, null, false)",
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "rollOverDisplay": false,
 "enabledInCardboard": true,
 "items": [
  {
   "class": "HotspotPanoramaOverlayImage",
   "image": "this.AnimatedImageResource_95B43A32_85C2_FB38_41D3_17D705E462BC",
   "pitch": 28.47,
   "yaw": -86.07,
   "hfov": 10.31,
   "distance": 100
  }
 ],
 "id": "overlay_9CF1643E_84FC_A022_41C2_6B0D01B302FC",
 "data": {
  "label": "Circle Point 01"
 },
 "class": "HotspotPanoramaOverlay"
},
{
 "useHandCursor": true,
 "maps": [
  {
   "image": {
    "levels": [
     {
      "url": "media/panorama_730DE196_795A_3333_41DD_463039028651_0_HS_2_0_0_map.gif",
      "width": 16,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ],
    "class": "ImageResource"
   },
   "yaw": -145.66,
   "hfov": 7.73,
   "class": "HotspotPanoramaOverlayMap",
   "pitch": 11.92
  }
 ],
 "areas": [
  {
   "click": "this.showPopupPanoramaOverlay(this.popup_9DED682A_84F5_602D_41DB_E83E83F08020, {'pressedBackgroundOpacity':0.3,'rollOverBackgroundColor':['#DDDDDD','#EEEEEE','#FFFFFF'],'pressedIconColor':'#888888','rollOverBorderSize':0,'backgroundOpacity':0.3,'iconWidth':20,'borderSize':0,'pressedBackgroundColor':['#DDDDDD','#EEEEEE','#FFFFFF'],'iconHeight':20,'paddingBottom':5,'pressedBorderColor':'#000000','rollOverBackgroundColorDirection':'vertical','backgroundColorDirection':'vertical','iconColor':'#000000','rollOverBackgroundColorRatios':[0,0.09803921568627451,1],'paddingLeft':5,'pressedIconLineWidth':5,'pressedBorderSize':0,'rollOverBorderColor':'#000000','iconLineWidth':5,'rollOverBackgroundOpacity':0.3,'backgroundColorRatios':[0,0.09803921568627451,1],'rollOverIconHeight':20,'rollOverIconColor':'#666666','rollOverIconWidth':20,'pressedBackgroundColorDirection':'vertical','pressedIconWidth':20,'pressedIconHeight':20,'paddingRight':5,'pressedBackgroundColorRatios':[0,0.09803921568627451,1],'paddingTop':5,'rollOverIconLineWidth':5,'backgroundColor':['#DDDDDD','#EEEEEE','#FFFFFF'],'borderColor':'#000000'}, this.ImageResource_9E7C08FC_84F7_6026_41D0_7EB56A141B4E, null, null, null, null, false)",
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "rollOverDisplay": false,
 "enabledInCardboard": true,
 "items": [
  {
   "class": "HotspotPanoramaOverlayImage",
   "image": "this.AnimatedImageResource_95B44A32_85C2_FB38_41CA_DB14B6C92A82",
   "pitch": 11.92,
   "yaw": -145.66,
   "hfov": 7.73,
   "distance": 100
  }
 ],
 "id": "overlay_9CFC55A8_84F3_E02D_41DF_C645EECB896C",
 "data": {
  "label": "Circle Point 01"
 },
 "class": "HotspotPanoramaOverlay"
},
{
 "bleachingDistance": 0.4,
 "yaw": 153.34,
 "pitch": 75.93,
 "bleaching": 0.7,
 "id": "overlay_8530E856_88BF_80C3_41BD_7ADD1C8BAA0E",
 "class": "LensFlarePanoramaOverlay"
},
{
 "media": "this.panorama_730DE196_795A_3333_41DD_463039028651",
 "end": "this.setComponentVisibility(this.Image_D840D102_D75C_687D_41E2_5A69FB769B4F, false, -1, this.effect_FEC837C1_EFE3_EC46_41D6_0DC86554E6BB, 'hideEffect', false); this.setComponentVisibility(this.Image_E26445DD_EFE6_AC7E_41DE_E8DA37C7CAEA, false, -1, this.effect_FEC8D7C2_EFE3_EC4A_41E7_C008FF2D914E, 'hideEffect', false); this.setComponentVisibility(this.Image_E287C216_EFE5_A7CA_41C9_5682F1474932, false, -1, this.effect_FEC8E7C2_EFE3_EC4A_41D7_D3093AB55AA6, 'hideEffect', false); this.setComponentVisibility(this.Image_E375B086_EFE3_A4CA_41E5_CBB39B1E10A0, false, -1, this.effect_FECF57C2_EFE3_EC4A_41CF_DB474A3D2E0B, 'hideEffect', false)",
 "start": "this.keepComponentVisibility(this.Image_D840D102_D75C_687D_41E2_5A69FB769B4F, true); this.keepComponentVisibility(this.Image_E26445DD_EFE6_AC7E_41DE_E8DA37C7CAEA, true); this.keepComponentVisibility(this.Image_E287C216_EFE5_A7CA_41C9_5682F1474932, true); this.keepComponentVisibility(this.Image_E375B086_EFE3_A4CA_41E5_CBB39B1E10A0, true)",
 "camera": "this.panorama_730DE196_795A_3333_41DD_463039028651_camera",
 "begin": "this.setMapLocation(this.PanoramaPlayListItem_E41EF501_FCC9_C31B_41E8_79DE8361AE22, this.ViewerAreaLabeled_89C27C2D_8643_DF28_41CC_82E4940CEC22MapPlayer); this.setEndToItemIndex(this.mainPlayList, 0, 1); this.keepComponentVisibility(this.Image_D840D102_D75C_687D_41E2_5A69FB769B4F, false); this.setComponentVisibility(this.Image_D840D102_D75C_687D_41E2_5A69FB769B4F, true, -1, this.effect_FEC877C1_EFE3_EC46_41DA_865A1ED01357, 'showEffect', false); this.keepComponentVisibility(this.Image_E26445DD_EFE6_AC7E_41DE_E8DA37C7CAEA, false); this.setComponentVisibility(this.Image_E26445DD_EFE6_AC7E_41DE_E8DA37C7CAEA, false, -1, this.effect_FEC827C2_EFE3_EC4A_41DD_00400BF2600C, 'hideEffect', false); this.keepComponentVisibility(this.Image_E287C216_EFE5_A7CA_41C9_5682F1474932, false); this.setComponentVisibility(this.Image_E287C216_EFE5_A7CA_41C9_5682F1474932, false, -1, this.effect_FEC8C7C2_EFE3_EC4A_41E2_51D34AAACE41, 'hideEffect', false); this.keepComponentVisibility(this.Image_E375B086_EFE3_A4CA_41E5_CBB39B1E10A0, false); this.setComponentVisibility(this.Image_E375B086_EFE3_A4CA_41E5_CBB39B1E10A0, false, -1, this.effect_FEC8B7C2_EFE3_EC4A_41E9_6302EF8C8A8B, 'hideEffect', false)",
 "player": "this.MainViewerPanoramaPlayer",
 "id": "PanoramaPlayListItem_E41EF501_FCC9_C31B_41E8_79DE8361AE22",
 "class": "PanoramaPlayListItem"
},
{
 "media": "this.panorama_76DBDE64_7966_1116_41DE_3E095CADAC22",
 "end": "this.setComponentVisibility(this.Image_D840D102_D75C_687D_41E2_5A69FB769B4F, false, -1, this.effect_FECF07C2_EFE3_EC4A_41ED_FC82F7CDB9A6, 'hideEffect', false); this.setComponentVisibility(this.Image_E26445DD_EFE6_AC7E_41DE_E8DA37C7CAEA, false, -1, this.effect_FEC877C4_EFE3_EC4E_41A6_F3D7B41199F9, 'hideEffect', false); this.setComponentVisibility(this.Image_E287C216_EFE5_A7CA_41C9_5682F1474932, false, -1, this.effect_FEC837C4_EFE3_EC4E_41EC_230B17FFD95A, 'hideEffect', false); this.setComponentVisibility(this.Image_E375B086_EFE3_A4CA_41E5_CBB39B1E10A0, false, -1, this.effect_FEC8C7C4_EFE3_EC4E_41B5_E459AB3A08D3, 'hideEffect', false)",
 "start": "this.keepComponentVisibility(this.Image_D840D102_D75C_687D_41E2_5A69FB769B4F, true); this.keepComponentVisibility(this.Image_E26445DD_EFE6_AC7E_41DE_E8DA37C7CAEA, true); this.keepComponentVisibility(this.Image_E287C216_EFE5_A7CA_41C9_5682F1474932, true); this.keepComponentVisibility(this.Image_E375B086_EFE3_A4CA_41E5_CBB39B1E10A0, true)",
 "camera": "this.panorama_76DBDE64_7966_1116_41DE_3E095CADAC22_camera",
 "begin": "this.setMapLocation(this.PanoramaPlayListItem_E41E2503_FCC9_C31F_41D3_8B9660FBA5FE, this.ViewerAreaLabeled_89C27C2D_8643_DF28_41CC_82E4940CEC22MapPlayer); this.setEndToItemIndex(this.mainPlayList, 1, 2); this.keepComponentVisibility(this.Image_D840D102_D75C_687D_41E2_5A69FB769B4F, false); this.setComponentVisibility(this.Image_D840D102_D75C_687D_41E2_5A69FB769B4F, true, -1, this.effect_FECF67C2_EFE3_EC4A_41D5_F592358F5755, 'showEffect', false); this.keepComponentVisibility(this.Image_E26445DD_EFE6_AC7E_41DE_E8DA37C7CAEA, false); this.setComponentVisibility(this.Image_E26445DD_EFE6_AC7E_41DE_E8DA37C7CAEA, false, -1, this.effect_FEC857C2_EFE3_EC48_41CF_5101AD6E9F18, 'hideEffect', false); this.keepComponentVisibility(this.Image_E287C216_EFE5_A7CA_41C9_5682F1474932, false); this.setComponentVisibility(this.Image_E287C216_EFE5_A7CA_41C9_5682F1474932, false, -1, this.effect_FEC807C4_EFE3_EC4E_41C3_F6B40BEE1E8B, 'hideEffect', false); this.keepComponentVisibility(this.Image_E375B086_EFE3_A4CA_41E5_CBB39B1E10A0, false); this.setComponentVisibility(this.Image_E375B086_EFE3_A4CA_41E5_CBB39B1E10A0, false, -1, this.effect_FEC827C4_EFE3_EC4E_41E4_E39992F6576A, 'hideEffect', false)",
 "player": "this.MainViewerPanoramaPlayer",
 "id": "PanoramaPlayListItem_E41E2503_FCC9_C31F_41D3_8B9660FBA5FE",
 "class": "PanoramaPlayListItem"
},
{
 "media": "this.panorama_732897FE_795A_1EF2_41D2_232B328B8366",
 "end": "this.setComponentVisibility(this.Image_D840D102_D75C_687D_41E2_5A69FB769B4F, false, -1, this.effect_FEC8B7C4_EFE3_EC4E_41DD_8FA205F16716, 'hideEffect', false); this.setComponentVisibility(this.Image_E26445DD_EFE6_AC7E_41DE_E8DA37C7CAEA, false, -1, this.effect_FECF47C4_EFE3_EC4E_41E7_29AF495BB613, 'hideEffect', false); this.setComponentVisibility(this.Image_E287C216_EFE5_A7CA_41C9_5682F1474932, false, -1, this.effect_FECF07C4_EFE3_EC4E_41E1_696B08C9CCEE, 'hideEffect', false); this.setComponentVisibility(this.Image_E375B086_EFE3_A4CA_41E5_CBB39B1E10A0, false, -1, this.effect_FECF27C4_EFE3_EC4E_41E1_6C6F6F88BEE3, 'hideEffect', false)",
 "start": "this.keepComponentVisibility(this.Image_D840D102_D75C_687D_41E2_5A69FB769B4F, true); this.keepComponentVisibility(this.Image_E26445DD_EFE6_AC7E_41DE_E8DA37C7CAEA, true); this.keepComponentVisibility(this.Image_E287C216_EFE5_A7CA_41C9_5682F1474932, true); this.keepComponentVisibility(this.Image_E375B086_EFE3_A4CA_41E5_CBB39B1E10A0, true)",
 "camera": "this.panorama_732897FE_795A_1EF2_41D2_232B328B8366_camera",
 "begin": "this.setMapLocation(this.PanoramaPlayListItem_E41FB503_FCC9_C31E_41DD_B0D976E082B7, this.ViewerAreaLabeled_89C27C2D_8643_DF28_41CC_82E4940CEC22MapPlayer); this.setEndToItemIndex(this.mainPlayList, 2, 3); this.keepComponentVisibility(this.Image_D840D102_D75C_687D_41E2_5A69FB769B4F, false); this.setComponentVisibility(this.Image_D840D102_D75C_687D_41E2_5A69FB769B4F, false, -1, this.effect_FEC887C4_EFE3_EC4E_41C1_F3EA59BD9F8C, 'hideEffect', false); this.keepComponentVisibility(this.Image_E26445DD_EFE6_AC7E_41DE_E8DA37C7CAEA, false); this.setComponentVisibility(this.Image_E26445DD_EFE6_AC7E_41DE_E8DA37C7CAEA, true, -1, this.effect_FEC8A7C4_EFE3_EC4E_41D8_DEC918F76A5E, 'showEffect', false); this.keepComponentVisibility(this.Image_E287C216_EFE5_A7CA_41C9_5682F1474932, false); this.setComponentVisibility(this.Image_E287C216_EFE5_A7CA_41C9_5682F1474932, false, -1, this.effect_FECF67C4_EFE3_EC4E_41E2_6132EE61A5A5, 'hideEffect', false); this.keepComponentVisibility(this.Image_E375B086_EFE3_A4CA_41E5_CBB39B1E10A0, false); this.setComponentVisibility(this.Image_E375B086_EFE3_A4CA_41E5_CBB39B1E10A0, false, -1, this.effect_FECF37C4_EFE3_EC4E_41D3_DDA4A164EE2C, 'hideEffect', false)",
 "player": "this.MainViewerPanoramaPlayer",
 "id": "PanoramaPlayListItem_E41FB503_FCC9_C31E_41DD_B0D976E082B7",
 "class": "PanoramaPlayListItem"
},
{
 "media": "this.panorama_73259445_795E_1116_41DB_B4DF38EAD57B",
 "end": "this.setComponentVisibility(this.Image_D840D102_D75C_687D_41E2_5A69FB769B4F, false, -1, this.effect_FECF97C5_EFE3_EC4E_41AD_438C2E45CD3F, 'hideEffect', false); this.setComponentVisibility(this.Image_E26445DD_EFE6_AC7E_41DE_E8DA37C7CAEA, false, -1, this.effect_FECE57C5_EFE3_EC4E_41E6_2F074EEC0B53, 'hideEffect', false); this.setComponentVisibility(this.Image_E287C216_EFE5_A7CA_41C9_5682F1474932, false, -1, this.effect_FECE07C5_EFE3_EC4E_41C7_4F6B2C3C13ED, 'hideEffect', false); this.setComponentVisibility(this.Image_E375B086_EFE3_A4CA_41E5_CBB39B1E10A0, false, -1, this.effect_FECED7C5_EFE3_EC4E_41EB_27B5B6E38BE4, 'hideEffect', false)",
 "start": "this.keepComponentVisibility(this.Image_D840D102_D75C_687D_41E2_5A69FB769B4F, true); this.keepComponentVisibility(this.Image_E26445DD_EFE6_AC7E_41DE_E8DA37C7CAEA, true); this.keepComponentVisibility(this.Image_E287C216_EFE5_A7CA_41C9_5682F1474932, true); this.keepComponentVisibility(this.Image_E375B086_EFE3_A4CA_41E5_CBB39B1E10A0, true)",
 "camera": "this.panorama_73259445_795E_1116_41DB_B4DF38EAD57B_camera",
 "begin": "this.setMapLocation(this.PanoramaPlayListItem_E41FF504_FCC9_C319_41E4_CA6B50663998, this.ViewerAreaLabeled_89C27C2D_8643_DF28_41CC_82E4940CEC22MapPlayer); this.setEndToItemIndex(this.mainPlayList, 3, 4); this.keepComponentVisibility(this.Image_D840D102_D75C_687D_41E2_5A69FB769B4F, false); this.setComponentVisibility(this.Image_D840D102_D75C_687D_41E2_5A69FB769B4F, false, -1, this.effect_FECFC7C5_EFE3_EC4E_41E4_C1CA69B32479, 'hideEffect', false); this.keepComponentVisibility(this.Image_E26445DD_EFE6_AC7E_41DE_E8DA37C7CAEA, false); this.setComponentVisibility(this.Image_E26445DD_EFE6_AC7E_41DE_E8DA37C7CAEA, true, -1, this.effect_FECFB7C5_EFE3_EC4E_41E2_A52EDF50BD29, 'showEffect', false); this.keepComponentVisibility(this.Image_E287C216_EFE5_A7CA_41C9_5682F1474932, false); this.setComponentVisibility(this.Image_E287C216_EFE5_A7CA_41C9_5682F1474932, false, -1, this.effect_FECE67C5_EFE3_EC4E_41DA_EE769117FA8E, 'hideEffect', false); this.keepComponentVisibility(this.Image_E375B086_EFE3_A4CA_41E5_CBB39B1E10A0, false); this.setComponentVisibility(this.Image_E375B086_EFE3_A4CA_41E5_CBB39B1E10A0, false, -1, this.effect_FECE37C5_EFE3_EC4E_41A3_35D853105567, 'hideEffect', false)",
 "player": "this.MainViewerPanoramaPlayer",
 "id": "PanoramaPlayListItem_E41FF504_FCC9_C319_41E4_CA6B50663998",
 "class": "PanoramaPlayListItem"
},
{
 "media": "this.panorama_732C4028_795E_111F_41D2_D52E4FD149C5",
 "end": "this.setComponentVisibility(this.Image_D840D102_D75C_687D_41E2_5A69FB769B4F, false, -1, this.effect_FECE87C5_EFE3_EC4E_41E7_4BB98A2371EF, 'hideEffect', false); this.setComponentVisibility(this.Image_E26445DD_EFE6_AC7E_41DE_E8DA37C7CAEA, false, -1, this.effect_FECF27C7_EFE3_EC4A_41C5_DDE22B6A1B87, 'hideEffect', false); this.setComponentVisibility(this.Image_E287C216_EFE5_A7CA_41C9_5682F1474932, false, -1, this.effect_FECFC7C7_EFE3_EC4A_41C2_AC5D2F49105E, 'hideEffect', false); this.setComponentVisibility(this.Image_E375B086_EFE3_A4CA_41E5_CBB39B1E10A0, false, -1, this.effect_FECF87C7_EFE3_EC4A_41E1_ABD50F2880B4, 'hideEffect', false)",
 "start": "this.keepComponentVisibility(this.Image_D840D102_D75C_687D_41E2_5A69FB769B4F, true); this.keepComponentVisibility(this.Image_E26445DD_EFE6_AC7E_41DE_E8DA37C7CAEA, true); this.keepComponentVisibility(this.Image_E287C216_EFE5_A7CA_41C9_5682F1474932, true); this.keepComponentVisibility(this.Image_E375B086_EFE3_A4CA_41E5_CBB39B1E10A0, true)",
 "camera": "this.panorama_732C4028_795E_111F_41D2_D52E4FD149C5_camera",
 "begin": "this.setMapLocation(this.PanoramaPlayListItem_E41F2504_FCC9_C319_41E1_79A5AF2467E7, this.ViewerAreaLabeled_89C27C2D_8643_DF28_41CC_82E4940CEC22MapPlayer); this.setEndToItemIndex(this.mainPlayList, 4, 5); this.keepComponentVisibility(this.Image_D840D102_D75C_687D_41E2_5A69FB769B4F, false); this.setComponentVisibility(this.Image_D840D102_D75C_687D_41E2_5A69FB769B4F, false, -1, this.effect_FECEE7C5_EFE3_EC4E_41D7_AFD29D5B1D6F, 'hideEffect', false); this.keepComponentVisibility(this.Image_E26445DD_EFE6_AC7E_41DE_E8DA37C7CAEA, false); this.setComponentVisibility(this.Image_E26445DD_EFE6_AC7E_41DE_E8DA37C7CAEA, true, -1, this.effect_FECF37C7_EFE3_EC4A_41D8_2809B4EF3336, 'showEffect', false); this.keepComponentVisibility(this.Image_E287C216_EFE5_A7CA_41C9_5682F1474932, false); this.setComponentVisibility(this.Image_E287C216_EFE5_A7CA_41C9_5682F1474932, false, -1, this.effect_FECFD7C7_EFE3_EC4A_41B5_87F70CD35030, 'hideEffect', false); this.keepComponentVisibility(this.Image_E375B086_EFE3_A4CA_41E5_CBB39B1E10A0, false); this.setComponentVisibility(this.Image_E375B086_EFE3_A4CA_41E5_CBB39B1E10A0, false, -1, this.effect_FECFE7C7_EFE3_EC4A_41E3_CE690166CC2D, 'hideEffect', false)",
 "player": "this.MainViewerPanoramaPlayer",
 "id": "PanoramaPlayListItem_E41F2504_FCC9_C319_41E1_79A5AF2467E7",
 "class": "PanoramaPlayListItem"
},
{
 "media": "this.panorama_732C3B40_795E_770E_41CC_1473FC0A1A20",
 "end": "this.setComponentVisibility(this.Image_D840D102_D75C_687D_41E2_5A69FB769B4F, false, -1, this.effect_FECE57C7_EFE3_EC4A_41DF_839991FC6264, 'hideEffect', false); this.setComponentVisibility(this.Image_E26445DD_EFE6_AC7E_41DE_E8DA37C7CAEA, false, -1, this.effect_FECE37C7_EFE3_EC4A_41EA_B67240B5F760, 'hideEffect', false); this.setComponentVisibility(this.Image_E287C216_EFE5_A7CA_41C9_5682F1474932, false, -1, this.effect_FECEC7C7_EFE3_EC4A_41E3_0B0FCB117141, 'hideEffect', false); this.setComponentVisibility(this.Image_E375B086_EFE3_A4CA_41E5_CBB39B1E10A0, false, -1, this.effect_FECEE7C8_EFE3_EC47_41E4_B39595C35122, 'hideEffect', false)",
 "start": "this.keepComponentVisibility(this.Image_D840D102_D75C_687D_41E2_5A69FB769B4F, true); this.keepComponentVisibility(this.Image_E26445DD_EFE6_AC7E_41DE_E8DA37C7CAEA, true); this.keepComponentVisibility(this.Image_E287C216_EFE5_A7CA_41C9_5682F1474932, true); this.keepComponentVisibility(this.Image_E375B086_EFE3_A4CA_41E5_CBB39B1E10A0, true)",
 "camera": "this.panorama_732C3B40_795E_770E_41CC_1473FC0A1A20_camera",
 "begin": "this.setMapLocation(this.PanoramaPlayListItem_E41C9506_FCC9_C319_41DE_D1431C2C1672, this.ViewerAreaLabeled_89C27C2D_8643_DF28_41CC_82E4940CEC22MapPlayer); this.setEndToItemIndex(this.mainPlayList, 5, 6); this.keepComponentVisibility(this.Image_D840D102_D75C_687D_41E2_5A69FB769B4F, false); this.setComponentVisibility(this.Image_D840D102_D75C_687D_41E2_5A69FB769B4F, false, -1, this.effect_FECFA7C7_EFE3_EC4A_41C5_4E2C9C517E44, 'hideEffect', false); this.keepComponentVisibility(this.Image_E26445DD_EFE6_AC7E_41DE_E8DA37C7CAEA, false); this.setComponentVisibility(this.Image_E26445DD_EFE6_AC7E_41DE_E8DA37C7CAEA, false, -1, this.effect_FECE67C7_EFE3_EC4A_41D5_E2CB0BCA72E7, 'hideEffect', false); this.keepComponentVisibility(this.Image_E287C216_EFE5_A7CA_41C9_5682F1474932, false); this.setComponentVisibility(this.Image_E287C216_EFE5_A7CA_41C9_5682F1474932, true, -1, this.effect_FECED7C7_EFE3_EC4A_41C4_2D004D8D2857, 'showEffect', false); this.keepComponentVisibility(this.Image_E375B086_EFE3_A4CA_41E5_CBB39B1E10A0, false); this.setComponentVisibility(this.Image_E375B086_EFE3_A4CA_41E5_CBB39B1E10A0, false, -1, this.effect_FECEF7C7_EFE3_EC4A_41E6_26F5741A4B48, 'hideEffect', false)",
 "player": "this.MainViewerPanoramaPlayer",
 "id": "PanoramaPlayListItem_E41C9506_FCC9_C319_41DE_D1431C2C1672",
 "class": "PanoramaPlayListItem"
},
{
 "media": "this.panorama_7329E6F5_795E_3EF6_41D8_241E9964F41D",
 "end": "this.setComponentVisibility(this.Image_D840D102_D75C_687D_41E2_5A69FB769B4F, false, -1, this.effect_FECD47C8_EFE3_EC47_41E6_1D266B4D4B35, 'hideEffect', false); this.setComponentVisibility(this.Image_E26445DD_EFE6_AC7E_41DE_E8DA37C7CAEA, false, -1, this.effect_FECD17C8_EFE3_EC47_41E7_4A6BEFD33311, 'hideEffect', false); this.setComponentVisibility(this.Image_E287C216_EFE5_A7CA_41C9_5682F1474932, false, -1, this.effect_FECD27C8_EFE3_EC47_41E6_32A4E8155C7B, 'hideEffect', false); this.setComponentVisibility(this.Image_E375B086_EFE3_A4CA_41E5_CBB39B1E10A0, false, -1, this.effect_FECD97C8_EFE3_EC47_41AC_8C18F56EAC28, 'hideEffect', false)",
 "start": "this.keepComponentVisibility(this.Image_D840D102_D75C_687D_41E2_5A69FB769B4F, true); this.keepComponentVisibility(this.Image_E26445DD_EFE6_AC7E_41DE_E8DA37C7CAEA, true); this.keepComponentVisibility(this.Image_E287C216_EFE5_A7CA_41C9_5682F1474932, true); this.keepComponentVisibility(this.Image_E375B086_EFE3_A4CA_41E5_CBB39B1E10A0, true)",
 "camera": "this.panorama_7329E6F5_795E_3EF6_41D8_241E9964F41D_camera",
 "begin": "this.setMapLocation(this.PanoramaPlayListItem_E41CC506_FCC9_C319_4162_E802CFCBBE62, this.ViewerAreaLabeled_89C27C2D_8643_DF28_41CC_82E4940CEC22MapPlayer); this.setEndToItemIndex(this.mainPlayList, 6, 7); this.keepComponentVisibility(this.Image_D840D102_D75C_687D_41E2_5A69FB769B4F, false); this.setComponentVisibility(this.Image_D840D102_D75C_687D_41E2_5A69FB769B4F, false, -1, this.effect_FECEA7C8_EFE3_EC47_41E3_F1C64972A0AC, 'hideEffect', false); this.keepComponentVisibility(this.Image_E26445DD_EFE6_AC7E_41DE_E8DA37C7CAEA, false); this.setComponentVisibility(this.Image_E26445DD_EFE6_AC7E_41DE_E8DA37C7CAEA, false, -1, this.effect_FECD77C8_EFE3_EC47_41E4_7B6FBA32EFC5, 'hideEffect', false); this.keepComponentVisibility(this.Image_E287C216_EFE5_A7CA_41C9_5682F1474932, false); this.setComponentVisibility(this.Image_E287C216_EFE5_A7CA_41C9_5682F1474932, true, -1, this.effect_FECD07C8_EFE3_EC47_41D4_2B353C89471E, 'showEffect', false); this.keepComponentVisibility(this.Image_E375B086_EFE3_A4CA_41E5_CBB39B1E10A0, false); this.setComponentVisibility(this.Image_E375B086_EFE3_A4CA_41E5_CBB39B1E10A0, false, -1, this.effect_FECDF7C8_EFE3_EC47_41CA_1EABD002AACA, 'hideEffect', false)",
 "player": "this.MainViewerPanoramaPlayer",
 "id": "PanoramaPlayListItem_E41CC506_FCC9_C319_4162_E802CFCBBE62",
 "class": "PanoramaPlayListItem"
},
{
 "media": "this.panorama_733590C3_795E_F112_41B8_CB3EED805644",
 "end": "this.setComponentVisibility(this.Image_D840D102_D75C_687D_41E2_5A69FB769B4F, false, -1, this.effect_FECC57C8_EFE3_EC47_41BE_D84942E7AD2E, 'hideEffect', false); this.setComponentVisibility(this.Image_E26445DD_EFE6_AC7E_41DE_E8DA37C7CAEA, false, -1, this.effect_FECEE7CA_EFE3_EC5A_41DB_4876643494E4, 'hideEffect', false); this.setComponentVisibility(this.Image_E287C216_EFE5_A7CA_41C9_5682F1474932, false, -1, this.effect_FECEB7CA_EFE3_EC5A_41DB_DE394F9892AB, 'hideEffect', false); this.setComponentVisibility(this.Image_E375B086_EFE3_A4CA_41E5_CBB39B1E10A0, false, -1, this.effect_FECD77CA_EFE3_EC5A_41CD_58E9A7E5DF67, 'hideEffect', false)",
 "start": "this.keepComponentVisibility(this.Image_D840D102_D75C_687D_41E2_5A69FB769B4F, true); this.keepComponentVisibility(this.Image_E26445DD_EFE6_AC7E_41DE_E8DA37C7CAEA, true); this.keepComponentVisibility(this.Image_E287C216_EFE5_A7CA_41C9_5682F1474932, true); this.keepComponentVisibility(this.Image_E375B086_EFE3_A4CA_41E5_CBB39B1E10A0, true)",
 "camera": "this.panorama_733590C3_795E_F112_41B8_CB3EED805644_camera",
 "begin": "this.setMapLocation(this.PanoramaPlayListItem_E41C3506_FCC9_C319_41DF_7892FA2AEE51, this.ViewerAreaLabeled_89C27C2D_8643_DF28_41CC_82E4940CEC22MapPlayer); this.setEndToItemIndex(this.mainPlayList, 7, 8); this.keepComponentVisibility(this.Image_D840D102_D75C_687D_41E2_5A69FB769B4F, false); this.setComponentVisibility(this.Image_D840D102_D75C_687D_41E2_5A69FB769B4F, false, -1, this.effect_FECDA7C8_EFE3_EC47_41E1_00D785C49512, 'hideEffect', false); this.keepComponentVisibility(this.Image_E26445DD_EFE6_AC7E_41DE_E8DA37C7CAEA, false); this.setComponentVisibility(this.Image_E26445DD_EFE6_AC7E_41DE_E8DA37C7CAEA, false, -1, this.effect_FECEF7CA_EFE3_EC5A_41E3_3CCDA313D683, 'hideEffect', false); this.keepComponentVisibility(this.Image_E287C216_EFE5_A7CA_41C9_5682F1474932, false); this.setComponentVisibility(this.Image_E287C216_EFE5_A7CA_41C9_5682F1474932, true, -1, this.effect_FECE87CA_EFE3_EC5A_41E5_3F2B89713721, 'showEffect', false); this.keepComponentVisibility(this.Image_E375B086_EFE3_A4CA_41E5_CBB39B1E10A0, false); this.setComponentVisibility(this.Image_E375B086_EFE3_A4CA_41E5_CBB39B1E10A0, false, -1, this.effect_FECD47CA_EFE3_EC5A_41D3_A7774A92E6B6, 'hideEffect', false)",
 "player": "this.MainViewerPanoramaPlayer",
 "id": "PanoramaPlayListItem_E41C3506_FCC9_C319_41DF_7892FA2AEE51",
 "class": "PanoramaPlayListItem"
},
{
 "media": "this.panorama_73C3C913_795A_1332_418B_6DB82AA86B9A",
 "end": "this.setComponentVisibility(this.Image_D840D102_D75C_687D_41E2_5A69FB769B4F, false, -1, this.effect_FEC337CD_EFE3_EC5E_41CC_2C73E44072C5, 'hideEffect', false); this.setComponentVisibility(this.Image_E26445DD_EFE6_AC7E_41DE_E8DA37C7CAEA, false, -1, this.effect_FECC57CD_EFE3_EC5E_41D5_E3848E4DAF40, 'hideEffect', false); this.setComponentVisibility(this.Image_E287C216_EFE5_A7CA_41C9_5682F1474932, false, -1, this.effect_FECC77CE_EFE3_EC5A_41E5_85B9564DB6FB, 'hideEffect', false); this.setComponentVisibility(this.Image_E375B086_EFE3_A4CA_41E5_CBB39B1E10A0, false, -1, this.effect_FECC37CE_EFE3_EC5A_41E2_76E36AD46288, 'hideEffect', false)",
 "start": "this.keepComponentVisibility(this.Image_D840D102_D75C_687D_41E2_5A69FB769B4F, true); this.keepComponentVisibility(this.Image_E26445DD_EFE6_AC7E_41DE_E8DA37C7CAEA, true); this.keepComponentVisibility(this.Image_E287C216_EFE5_A7CA_41C9_5682F1474932, true); this.keepComponentVisibility(this.Image_E375B086_EFE3_A4CA_41E5_CBB39B1E10A0, true)",
 "camera": "this.panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_camera",
 "begin": "this.setMapLocation(this.PanoramaPlayListItem_E41DF507_FCC9_C327_41EF_123DA5B0B3E2, this.ViewerAreaLabeled_89C27C2D_8643_DF28_41CC_82E4940CEC22MapPlayer); this.setEndToItemIndex(this.mainPlayList, 10, 11); this.keepComponentVisibility(this.Image_D840D102_D75C_687D_41E2_5A69FB769B4F, false); this.setComponentVisibility(this.Image_D840D102_D75C_687D_41E2_5A69FB769B4F, false, -1, this.effect_FEC317CB_EFE3_EC5A_41E6_C436288E6AF7, 'hideEffect', false); this.keepComponentVisibility(this.Image_E26445DD_EFE6_AC7E_41DE_E8DA37C7CAEA, false); this.setComponentVisibility(this.Image_E26445DD_EFE6_AC7E_41DE_E8DA37C7CAEA, false, -1, this.effect_FECDA7CD_EFE3_EC5E_41E7_D02AA26CB555, 'hideEffect', false); this.keepComponentVisibility(this.Image_E287C216_EFE5_A7CA_41C9_5682F1474932, false); this.setComponentVisibility(this.Image_E287C216_EFE5_A7CA_41C9_5682F1474932, false, -1, this.effect_FECC47CE_EFE3_EC5A_41D8_B574660FF64C, 'hideEffect', false); this.keepComponentVisibility(this.Image_E375B086_EFE3_A4CA_41E5_CBB39B1E10A0, false); this.setComponentVisibility(this.Image_E375B086_EFE3_A4CA_41E5_CBB39B1E10A0, true, -1, this.effect_FECC17CE_EFE3_EC5A_41D6_517EE1B7D8E7, 'showEffect', false)",
 "player": "this.MainViewerPanoramaPlayer",
 "id": "PanoramaPlayListItem_E41DF507_FCC9_C327_41EF_123DA5B0B3E2",
 "class": "PanoramaPlayListItem"
},
{
 "useHandCursor": true,
 "maps": [
  {
   "image": {
    "levels": [
     {
      "url": "media/panorama_7337AB58_795E_173E_41D0_979CD2C06DC4_0_HS_0_0_0_map.gif",
      "width": 36,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ],
    "class": "ImageResource"
   },
   "yaw": 156.13,
   "hfov": 8.11,
   "class": "HotspotPanoramaOverlayMap",
   "pitch": -20.6
  }
 ],
 "areas": [
  {
   "click": "this.startPanoramaWithCamera(this.panorama_7334C51E_795E_1332_41D3_A11F441094B5, this.camera_E7DDF5DF_FCC9_C327_41E5_835D657820A8); this.mainPlayList.set('selectedIndex', 9)",
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "rollOverDisplay": false,
 "enabledInCardboard": true,
 "items": [
  {
   "class": "HotspotPanoramaOverlayImage",
   "image": "this.AnimatedImageResource_635F7FDE_795E_2F33_41D6_06554C7A1867",
   "pitch": -20.6,
   "yaw": 156.13,
   "hfov": 8.11,
   "distance": 100
  }
 ],
 "id": "overlay_683C2011_7967_F10E_41DB_64D0D456C23A",
 "data": {
  "label": "Circle Arrow 02b"
 },
 "class": "HotspotPanoramaOverlay"
},
{
 "useHandCursor": true,
 "maps": [
  {
   "image": {
    "levels": [
     {
      "url": "media/panorama_7337AB58_795E_173E_41D0_979CD2C06DC4_0_HS_1_0_0_map.gif",
      "width": 36,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ],
    "class": "ImageResource"
   },
   "yaw": -113.93,
   "hfov": 8.38,
   "class": "HotspotPanoramaOverlayMap",
   "pitch": -14.64
  }
 ],
 "areas": [
  {
   "click": "this.startPanoramaWithCamera(this.panorama_733590C3_795E_F112_41B8_CB3EED805644, this.camera_E7D5D5C8_FCC9_C32A_41DB_C427D9D218B9); this.mainPlayList.set('selectedIndex', 7)",
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "rollOverDisplay": false,
 "enabledInCardboard": true,
 "items": [
  {
   "class": "HotspotPanoramaOverlayImage",
   "image": "this.AnimatedImageResource_635F1FDE_795E_2F33_41DA_78B8C5DC5152",
   "pitch": -14.64,
   "yaw": -113.93,
   "hfov": 8.38,
   "distance": 100
  }
 ],
 "id": "overlay_6BAA75D6_7966_3333_4175_3ACF70D7C37A",
 "data": {
  "label": "Circle Arrow 02b"
 },
 "class": "HotspotPanoramaOverlay"
},
{
 "useHandCursor": true,
 "maps": [
  {
   "image": {
    "levels": [
     {
      "url": "media/panorama_7337AB58_795E_173E_41D0_979CD2C06DC4_0_HS_2_0_0_map.gif",
      "width": 22,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ],
    "class": "ImageResource"
   },
   "yaw": 66.82,
   "hfov": 4.49,
   "class": "HotspotPanoramaOverlayMap",
   "pitch": -0.92
  }
 ],
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "toolTip": "Gedung B",
   "mapColor": "#FF0000"
  }
 ],
 "rollOverDisplay": false,
 "enabledInCardboard": true,
 "items": [
  {
   "yaw": 66.82,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 50,
   "image": {
    "levels": [
     {
      "url": "media/panorama_7337AB58_795E_173E_41D0_979CD2C06DC4_0_HS_2_0.png",
      "width": 148,
      "class": "ImageResourceLevel",
      "height": 105
     }
    ],
    "class": "ImageResource"
   },
   "pitch": -0.92,
   "hfov": 4.49
  }
 ],
 "id": "overlay_932B97D5_8642_6978_41C9_F823D61BA3D2",
 "data": {
  "label": "Image"
 },
 "class": "HotspotPanoramaOverlay"
},
{
 "useHandCursor": true,
 "maps": [
  {
   "image": {
    "levels": [
     {
      "url": "media/panorama_7337AB58_795E_173E_41D0_979CD2C06DC4_0_HS_3_0_0_map.gif",
      "width": 22,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ],
    "class": "ImageResource"
   },
   "yaw": -24,
   "hfov": 4.49,
   "class": "HotspotPanoramaOverlayMap",
   "pitch": -0.92
  }
 ],
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "toolTip": "Gedung H",
   "mapColor": "#FF0000"
  }
 ],
 "rollOverDisplay": false,
 "enabledInCardboard": true,
 "items": [
  {
   "yaw": -24,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 50,
   "image": {
    "levels": [
     {
      "url": "media/panorama_7337AB58_795E_173E_41D0_979CD2C06DC4_0_HS_3_0.png",
      "width": 148,
      "class": "ImageResourceLevel",
      "height": 105
     }
    ],
    "class": "ImageResource"
   },
   "pitch": -0.92,
   "hfov": 4.49
  }
 ],
 "id": "overlay_93B8BEC8_8642_DB68_41D1_3E39C7C3A04C",
 "data": {
  "label": "Image"
 },
 "class": "HotspotPanoramaOverlay"
},
{
 "toolTipBorderSize": 1,
 "horizontalAlign": "center",
 "maxHeight": 58,
 "maxWidth": 58,
 "id": "IconButton_995DE95F_88CD_80C1_41D2_8B3FD074CB70",
 "backgroundOpacity": 0,
 "toolTipDisplayTime": 600,
 "width": 58,
 "toolTipPaddingTop": 4,
 "toolTipShadowOpacity": 1,
 "toolTipPaddingLeft": 6,
 "toolTipBorderRadius": 3,
 "borderRadius": 0,
 "toolTipFontStyle": "normal",
 "paddingLeft": 0,
 "minHeight": 1,
 "toolTipFontFamily": "Arial",
 "propagateClick": true,
 "toolTipTextShadowOpacity": 0,
 "verticalAlign": "middle",
 "paddingRight": 0,
 "height": 58,
 "toolTipBorderColor": "#767676",
 "minWidth": 1,
 "mode": "toggle",
 "toolTipShadowHorizontalLength": 0,
 "toolTipShadowSpread": 0,
 "toolTipShadowBlurRadius": 3,
 "toolTipBackgroundColor": "#F6F6F6",
 "class": "IconButton",
 "toolTipTextShadowColor": "#000000",
 "toolTipOpacity": 1,
 "toolTipFontColor": "#606060",
 "toolTipShadowVerticalLength": 0,
 "paddingTop": 0,
 "pressedIconURL": "skin/IconButton_995DE95F_88CD_80C1_41D2_8B3FD074CB70_pressed.png",
 "toolTipPaddingBottom": 4,
 "paddingBottom": 0,
 "toolTipFontSize": 12,
 "borderSize": 0,
 "toolTipTextShadowBlurRadius": 3,
 "toolTipShadowColor": "#333333",
 "iconURL": "skin/IconButton_995DE95F_88CD_80C1_41D2_8B3FD074CB70.png",
 "transparencyActive": true,
 "shadow": false,
 "toolTipFontWeight": "normal",
 "data": {
  "name": "IconButton HS "
 },
 "pressedRollOverIconURL": "skin/IconButton_995DE95F_88CD_80C1_41D2_8B3FD074CB70_pressed_rollover.png",
 "cursor": "hand",
 "toolTip": "Mode Panorama",
 "toolTipPaddingRight": 6
},
{
 "toolTipBorderSize": 1,
 "horizontalAlign": "center",
 "maxHeight": 58,
 "maxWidth": 58,
 "id": "IconButton_995DC95F_88CD_80C1_41CE_FCF394C7ED30",
 "backgroundOpacity": 0,
 "toolTipDisplayTime": 600,
 "width": 58,
 "toolTipPaddingTop": 4,
 "toolTipShadowOpacity": 1,
 "toolTipPaddingLeft": 6,
 "toolTipBorderRadius": 3,
 "borderRadius": 0,
 "toolTipFontStyle": "normal",
 "paddingLeft": 0,
 "minHeight": 1,
 "toolTipFontFamily": "Arial",
 "propagateClick": true,
 "toolTipTextShadowOpacity": 0,
 "verticalAlign": "middle",
 "paddingRight": 0,
 "height": 58,
 "toolTipBorderColor": "#767676",
 "minWidth": 1,
 "mode": "toggle",
 "toolTipShadowHorizontalLength": 0,
 "toolTipShadowSpread": 0,
 "toolTipShadowBlurRadius": 3,
 "toolTipBackgroundColor": "#F6F6F6",
 "class": "IconButton",
 "toolTipTextShadowColor": "#000000",
 "toolTipOpacity": 1,
 "toolTipFontColor": "#606060",
 "toolTipShadowVerticalLength": 0,
 "paddingTop": 0,
 "pressedIconURL": "skin/IconButton_995DC95F_88CD_80C1_41CE_FCF394C7ED30_pressed.png",
 "toolTipPaddingBottom": 4,
 "paddingBottom": 0,
 "toolTipFontSize": 12,
 "borderSize": 0,
 "toolTipTextShadowBlurRadius": 3,
 "toolTipShadowColor": "#333333",
 "iconURL": "skin/IconButton_995DC95F_88CD_80C1_41CE_FCF394C7ED30.png",
 "transparencyActive": true,
 "shadow": false,
 "toolTipFontWeight": "normal",
 "data": {
  "name": "IconButton GYRO"
 },
 "pressedRollOverIconURL": "skin/IconButton_995DC95F_88CD_80C1_41CE_FCF394C7ED30_pressed_rollover.png",
 "cursor": "hand",
 "toolTip": "Mode Kunci Gyro ( Untuk HP )",
 "toolTipPaddingRight": 6
},
{
 "toolTipBorderSize": 1,
 "horizontalAlign": "center",
 "maxHeight": 58,
 "maxWidth": 58,
 "id": "IconButton_995DD95F_88CD_80C1_41BD_4F7B73F1B09D",
 "backgroundOpacity": 0,
 "toolTipDisplayTime": 600,
 "width": 58,
 "toolTipPaddingTop": 4,
 "toolTipShadowOpacity": 1,
 "toolTipPaddingLeft": 6,
 "toolTipBorderRadius": 3,
 "borderRadius": 0,
 "toolTipFontStyle": "normal",
 "paddingLeft": 0,
 "rollOverIconURL": "skin/IconButton_995DD95F_88CD_80C1_41BD_4F7B73F1B09D_rollover.png",
 "minHeight": 1,
 "toolTipFontFamily": "Arial",
 "propagateClick": true,
 "toolTipTextShadowOpacity": 0,
 "verticalAlign": "middle",
 "paddingRight": 0,
 "height": 58,
 "toolTipBorderColor": "#767676",
 "minWidth": 1,
 "mode": "push",
 "toolTipShadowHorizontalLength": 0,
 "toolTipShadowSpread": 0,
 "toolTipShadowBlurRadius": 3,
 "toolTipBackgroundColor": "#F6F6F6",
 "class": "IconButton",
 "toolTipTextShadowColor": "#000000",
 "toolTipOpacity": 1,
 "toolTipFontColor": "#606060",
 "toolTipShadowVerticalLength": 0,
 "paddingTop": 0,
 "toolTipPaddingBottom": 4,
 "paddingBottom": 0,
 "toolTipFontSize": 12,
 "borderSize": 0,
 "toolTipTextShadowBlurRadius": 3,
 "toolTipShadowColor": "#333333",
 "iconURL": "skin/IconButton_995DD95F_88CD_80C1_41BD_4F7B73F1B09D.png",
 "transparencyActive": true,
 "shadow": false,
 "toolTipFontWeight": "normal",
 "data": {
  "name": "IconButton VR"
 },
 "cursor": "hand",
 "toolTip": "Mode VR ( Untuk HP )",
 "toolTipPaddingRight": 6
},
{
 "useHandCursor": true,
 "maps": [
  {
   "image": {
    "levels": [
     {
      "url": "media/panorama_733B1881_795A_310E_41D0_71EE0B4E7C7D_0_HS_0_0_0_map.gif",
      "width": 36,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ],
    "class": "ImageResource"
   },
   "yaw": -177.08,
   "hfov": 9.22,
   "class": "HotspotPanoramaOverlayMap",
   "pitch": -42.13
  }
 ],
 "areas": [
  {
   "click": "this.startPanoramaWithCamera(this.panorama_732A663F_795A_1172_41DA_08FB976B5F29, this.camera_E43B8582_FCC9_C319_41E8_7E856F3D469E); this.mainPlayList.set('selectedIndex', 11)",
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "rollOverDisplay": false,
 "enabledInCardboard": true,
 "items": [
  {
   "class": "HotspotPanoramaOverlayImage",
   "image": "this.AnimatedImageResource_96EA04CE_8644_A4F2_416B_3597C1DFEFAA",
   "pitch": -42.13,
   "yaw": -177.08,
   "hfov": 9.22,
   "distance": 100
  }
 ],
 "id": "overlay_9613614D_8644_BDF6_41C0_BBE2771244FF",
 "data": {
  "label": "Circle Arrow 02b"
 },
 "class": "HotspotPanoramaOverlay"
},
{
 "useHandCursor": true,
 "maps": [
  {
   "image": {
    "levels": [
     {
      "url": "media/panorama_733B1881_795A_310E_41D0_71EE0B4E7C7D_0_HS_1_0_0_map.gif",
      "width": 22,
      "class": "ImageResourceLevel",
      "height": 15
     }
    ],
    "class": "ImageResource"
   },
   "yaw": -19.64,
   "hfov": 10.08,
   "class": "HotspotPanoramaOverlayMap",
   "pitch": -4.88
  }
 ],
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "toolTip": "Loket Administrasi Untuk Proposal Tenaga Pendidik",
   "mapColor": "#FF0000"
  }
 ],
 "rollOverDisplay": false,
 "enabledInCardboard": true,
 "items": [
  {
   "yaw": -19.64,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 50,
   "image": {
    "levels": [
     {
      "url": "media/panorama_733B1881_795A_310E_41D0_71EE0B4E7C7D_0_HS_1_0.png",
      "width": 334,
      "class": "ImageResourceLevel",
      "height": 237
     }
    ],
    "class": "ImageResource"
   },
   "pitch": -4.88,
   "hfov": 10.08
  }
 ],
 "id": "overlay_9430F716_8645_A593_41DF_101C0FB34DE4",
 "data": {
  "label": "Image"
 },
 "class": "HotspotPanoramaOverlay"
},
{
 "useHandCursor": true,
 "maps": [
  {
   "image": {
    "levels": [
     {
      "url": "media/panorama_7329E6F5_795E_3EF6_41D8_241E9964F41D_0_HS_0_0_0_map.gif",
      "width": 36,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ],
    "class": "ImageResource"
   },
   "yaw": -6.27,
   "hfov": 8.46,
   "class": "HotspotPanoramaOverlayMap",
   "pitch": -12.66
  }
 ],
 "areas": [
  {
   "click": "this.startPanoramaWithCamera(this.panorama_732C3B40_795E_770E_41CC_1473FC0A1A20, this.camera_E7E2A63A_FCC9_C169_41CB_AC7399C72931); this.mainPlayList.set('selectedIndex', 5)",
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "rollOverDisplay": false,
 "enabledInCardboard": true,
 "items": [
  {
   "class": "HotspotPanoramaOverlayImage",
   "image": "this.AnimatedImageResource_635F7FDC_795E_2F36_41B6_4A40B48B0C41",
   "pitch": -12.66,
   "yaw": -6.27,
   "hfov": 8.46,
   "distance": 100
  }
 ],
 "id": "overlay_6855F346_7979_F712_41DC_FE1424AD9605",
 "data": {
  "label": "Circle Arrow 02b"
 },
 "class": "HotspotPanoramaOverlay"
},
{
 "useHandCursor": true,
 "maps": [
  {
   "image": {
    "levels": [
     {
      "url": "media/panorama_7329E6F5_795E_3EF6_41D8_241E9964F41D_0_HS_1_0_0_map.gif",
      "width": 36,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ],
    "class": "ImageResource"
   },
   "yaw": 175.14,
   "hfov": 8.32,
   "class": "HotspotPanoramaOverlayMap",
   "pitch": -16.14
  }
 ],
 "areas": [
  {
   "click": "this.startPanoramaWithCamera(this.panorama_733590C3_795E_F112_41B8_CB3EED805644, this.camera_E7FD9624_FCC9_C119_41CE_3C5A6052F6E5); this.mainPlayList.set('selectedIndex', 7)",
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "rollOverDisplay": false,
 "enabledInCardboard": true,
 "items": [
  {
   "class": "HotspotPanoramaOverlayImage",
   "image": "this.AnimatedImageResource_635C8FDD_795E_2F36_41B7_98CF95CFDBC5",
   "pitch": -16.14,
   "yaw": 175.14,
   "hfov": 8.32,
   "distance": 100
  }
 ],
 "id": "overlay_6BE39FDA_7966_6F33_41C1_757BAE53A703",
 "data": {
  "label": "Circle Arrow 02b"
 },
 "class": "HotspotPanoramaOverlay"
},
{
 "useHandCursor": true,
 "maps": [
  {
   "image": {
    "levels": [
     {
      "url": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_0_HS_19_1_0_map.gif",
      "width": 110,
      "class": "ImageResourceLevel",
      "height": 200
     }
    ],
    "class": "ImageResource"
   },
   "yaw": -73.68,
   "hfov": 6.96,
   "class": "HotspotPanoramaOverlayMap",
   "pitch": -3.22
  }
 ],
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "toolTip": "Akses PIntu Keluar Masuk",
   "mapColor": "#FF0000"
  }
 ],
 "rollOverDisplay": true,
 "enabledInCardboard": true,
 "items": [
  {
   "yaw": -73.68,
   "class": "HotspotPanoramaOverlayImage",
   "roll": 0,
   "distance": 50,
   "image": {
    "levels": [
     {
      "url": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_0_HS_19_0.png",
      "width": 230,
      "class": "ImageResourceLevel",
      "height": 419
     }
    ],
    "class": "ImageResource"
   },
   "pitch": -3.22,
   "hfov": 6.96
  }
 ],
 "id": "overlay_E596E34A_F01D_A45A_41A2_4E3A37F366FB",
 "data": {
  "label": "Polygon"
 },
 "class": "HotspotPanoramaOverlay"
},
{
 "useHandCursor": true,
 "maps": [
  {
   "image": {
    "levels": [
     {
      "url": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_0_HS_0_0_0_map.gif",
      "width": 36,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ],
    "class": "ImageResource"
   },
   "yaw": 91.55,
   "hfov": 8.07,
   "class": "HotspotPanoramaOverlayMap",
   "pitch": -21.42
  }
 ],
 "areas": [
  {
   "click": "this.mainPlayList.set('selectedIndex', 8)",
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "rollOverDisplay": false,
 "enabledInCardboard": true,
 "items": [
  {
   "class": "HotspotPanoramaOverlayImage",
   "image": "this.AnimatedImageResource_635F8FE0_795E_2F0E_41C9_927FC25F3E30",
   "pitch": -21.42,
   "yaw": 91.55,
   "hfov": 8.07,
   "distance": 100
  }
 ],
 "id": "overlay_681727A8_796A_7F1E_41C2_BEB45CEFAA0B",
 "data": {
  "label": "Circle Arrow 02b"
 },
 "class": "HotspotPanoramaOverlay"
},
{
 "useHandCursor": true,
 "maps": [
  {
   "image": {
    "levels": [
     {
      "url": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_0_HS_1_0_0_map.gif",
      "width": 17,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ],
    "class": "ImageResource"
   },
   "yaw": -65.78,
   "hfov": 5.82,
   "class": "HotspotPanoramaOverlayMap",
   "pitch": -18.74
  }
 ],
 "areas": [
  {
   "click": "this.openLink('files/file_68B59D5E_799B_8B52_41A5_1BD76220D819.pdf', '_blank')",
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "rollOverDisplay": false,
 "enabledInCardboard": true,
 "items": [
  {
   "yaw": -65.78,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 50,
   "image": {
    "levels": [
     {
      "url": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_0_HS_1_0.png",
      "width": 203,
      "class": "ImageResourceLevel",
      "height": 185
     }
    ],
    "class": "ImageResource"
   },
   "pitch": -18.74,
   "hfov": 5.82
  }
 ],
 "id": "overlay_68A675EA_796E_1312_41A3_B4ACF60DA207",
 "data": {
  "label": "Image"
 },
 "class": "HotspotPanoramaOverlay"
},
{
 "useHandCursor": true,
 "maps": [
  {
   "image": {
    "levels": [
     {
      "url": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_0_HS_2_0_0_map.gif",
      "width": 17,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ],
    "class": "ImageResource"
   },
   "yaw": -89.47,
   "hfov": 5.79,
   "class": "HotspotPanoramaOverlayMap",
   "pitch": -19.73
  }
 ],
 "areas": [
  {
   "click": "this.openLink('files/file_68B62D5F_799B_8B52_41D3_1AB5DB80A5F5.pdf', '_blank')",
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "rollOverDisplay": false,
 "enabledInCardboard": true,
 "items": [
  {
   "yaw": -89.47,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 50,
   "image": {
    "levels": [
     {
      "url": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_0_HS_2_0.png",
      "width": 203,
      "class": "ImageResourceLevel",
      "height": 185
     }
    ],
    "class": "ImageResource"
   },
   "pitch": -19.73,
   "hfov": 5.79
  }
 ],
 "id": "overlay_68CE7222_796E_1113_41C3_DD63083DDABD",
 "data": {
  "label": "Image"
 },
 "class": "HotspotPanoramaOverlay"
},
{
 "useHandCursor": true,
 "maps": [
  {
   "image": {
    "levels": [
     {
      "url": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_0_HS_3_0_0_map.gif",
      "width": 17,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ],
    "class": "ImageResource"
   },
   "yaw": -112.17,
   "hfov": 5.85,
   "class": "HotspotPanoramaOverlayMap",
   "pitch": -18.04
  }
 ],
 "areas": [
  {
   "click": "this.openLink('files/file_68B7FD5F_799B_8B52_41CF_FCA2B8CC0651.pdf', '_blank')",
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "rollOverDisplay": false,
 "enabledInCardboard": true,
 "items": [
  {
   "yaw": -112.17,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 50,
   "image": {
    "levels": [
     {
      "url": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_0_HS_3_0.png",
      "width": 203,
      "class": "ImageResourceLevel",
      "height": 185
     }
    ],
    "class": "ImageResource"
   },
   "pitch": -18.04,
   "hfov": 5.85
  }
 ],
 "id": "overlay_6B4A4D7D_796E_33F6_41D7_F12FEBCA2C46",
 "data": {
  "label": "Image"
 },
 "class": "HotspotPanoramaOverlay"
},
{
 "useHandCursor": true,
 "maps": [
  {
   "image": {
    "levels": [
     {
      "url": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_0_HS_4_0_0_map.gif",
      "width": 16,
      "class": "ImageResourceLevel",
      "height": 17
     }
    ],
    "class": "ImageResource"
   },
   "yaw": -149.08,
   "hfov": 3.36,
   "class": "HotspotPanoramaOverlayMap",
   "pitch": 1.33
  }
 ],
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "rollOverDisplay": false,
 "enabledInCardboard": true,
 "items": [
  {
   "yaw": -149.08,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 50,
   "image": {
    "levels": [
     {
      "url": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_0_HS_4_0.png",
      "width": 111,
      "class": "ImageResourceLevel",
      "height": 118
     }
    ],
    "class": "ImageResource"
   },
   "pitch": 1.33,
   "hfov": 3.36
  }
 ],
 "id": "overlay_6BC6EB56_796B_F732_4183_7A1A9A48BBB5",
 "data": {
  "label": "Image"
 },
 "class": "HotspotPanoramaOverlay"
},
{
 "useHandCursor": true,
 "maps": [
  {
   "image": {
    "levels": [
     {
      "url": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_0_HS_5_0_0_map.gif",
      "width": 16,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ],
    "class": "ImageResource"
   },
   "yaw": -139.57,
   "hfov": 3.22,
   "class": "HotspotPanoramaOverlayMap",
   "pitch": -11.04
  }
 ],
 "areas": [
  {
   "click": "this.showPopupPanoramaOverlay(this.popup_74647F32_798A_88D3_41B8_340BE1EA3095, {'pressedBackgroundOpacity':0.3,'rollOverBackgroundColor':['#DDDDDD','#EEEEEE','#FFFFFF'],'pressedIconColor':'#888888','rollOverBorderSize':0,'backgroundOpacity':0.3,'iconWidth':20,'borderSize':0,'pressedBackgroundColor':['#DDDDDD','#EEEEEE','#FFFFFF'],'iconHeight':20,'paddingBottom':5,'pressedBorderColor':'#000000','rollOverBackgroundColorDirection':'vertical','backgroundColorDirection':'vertical','iconColor':'#000000','rollOverBackgroundColorRatios':[0,0.09803921568627451,1],'paddingLeft':5,'pressedIconLineWidth':5,'pressedBorderSize':0,'rollOverBorderColor':'#000000','iconLineWidth':5,'rollOverBackgroundOpacity':0.3,'backgroundColorRatios':[0,0.09803921568627451,1],'rollOverIconHeight':20,'rollOverIconColor':'#666666','rollOverIconWidth':20,'pressedBackgroundColorDirection':'vertical','pressedIconWidth':20,'pressedIconHeight':20,'paddingRight':5,'pressedBackgroundColorRatios':[0,0.09803921568627451,1],'paddingTop':5,'rollOverIconLineWidth':5,'backgroundColor':['#DDDDDD','#EEEEEE','#FFFFFF'],'borderColor':'#000000'}, this.ImageResource_68BA0D5F_799B_8B52_41D4_37D218D628E6, null, null, null, null, false)",
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "rollOverDisplay": false,
 "enabledInCardboard": true,
 "items": [
  {
   "yaw": -139.57,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 50,
   "image": {
    "levels": [
     {
      "url": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_0_HS_5_0.png",
      "width": 108,
      "class": "ImageResourceLevel",
      "height": 109
     }
    ],
    "class": "ImageResource"
   },
   "pitch": -11.04,
   "hfov": 3.22
  }
 ],
 "id": "overlay_6A041E4C_796A_3116_41C8_9F834E2E19F2",
 "data": {
  "label": "Image"
 },
 "class": "HotspotPanoramaOverlay"
},
{
 "useHandCursor": true,
 "maps": [
  {
   "image": {
    "levels": [
     {
      "url": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_0_HS_6_0_0_map.gif",
      "width": 16,
      "class": "ImageResourceLevel",
      "height": 17
     }
    ],
    "class": "ImageResource"
   },
   "yaw": -137.43,
   "hfov": 3.11,
   "class": "HotspotPanoramaOverlayMap",
   "pitch": 1.94
  }
 ],
 "areas": [
  {
   "click": "this.showPopupPanoramaOverlay(this.popup_77272795_798A_87D1_41DC_5158A2CBB751, {'pressedBackgroundOpacity':0.3,'rollOverBackgroundColor':['#DDDDDD','#EEEEEE','#FFFFFF'],'pressedIconColor':'#888888','rollOverBorderSize':0,'backgroundOpacity':0.3,'iconWidth':20,'borderSize':0,'pressedBackgroundColor':['#DDDDDD','#EEEEEE','#FFFFFF'],'iconHeight':20,'paddingBottom':5,'pressedBorderColor':'#000000','rollOverBackgroundColorDirection':'vertical','backgroundColorDirection':'vertical','iconColor':'#000000','rollOverBackgroundColorRatios':[0,0.09803921568627451,1],'paddingLeft':5,'pressedIconLineWidth':5,'pressedBorderSize':0,'rollOverBorderColor':'#000000','iconLineWidth':5,'rollOverBackgroundOpacity':0.3,'backgroundColorRatios':[0,0.09803921568627451,1],'rollOverIconHeight':20,'rollOverIconColor':'#666666','rollOverIconWidth':20,'pressedBackgroundColorDirection':'vertical','pressedIconWidth':20,'pressedIconHeight':20,'paddingRight':5,'pressedBackgroundColorRatios':[0,0.09803921568627451,1],'paddingTop':5,'rollOverIconLineWidth':5,'backgroundColor':['#DDDDDD','#EEEEEE','#FFFFFF'],'borderColor':'#000000'}, this.ImageResource_68A11D68_799B_8B7E_41C8_8B1131697682, null, null, null, null, false)",
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "rollOverDisplay": false,
 "enabledInCardboard": true,
 "items": [
  {
   "yaw": -137.43,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 50,
   "image": {
    "levels": [
     {
      "url": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_0_HS_6_0.png",
      "width": 102,
      "class": "ImageResourceLevel",
      "height": 112
     }
    ],
    "class": "ImageResource"
   },
   "pitch": 1.94,
   "hfov": 3.11
  }
 ],
 "id": "overlay_68B27D64_796A_1316_41C8_E346A4AD51F0",
 "data": {
  "label": "Image"
 },
 "class": "HotspotPanoramaOverlay"
},
{
 "useHandCursor": true,
 "maps": [
  {
   "image": {
    "levels": [
     {
      "url": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_0_HS_7_0_0_map.gif",
      "width": 16,
      "class": "ImageResourceLevel",
      "height": 17
     }
    ],
    "class": "ImageResource"
   },
   "yaw": 159.85,
   "hfov": 3.03,
   "class": "HotspotPanoramaOverlayMap",
   "pitch": -13.01
  }
 ],
 "areas": [
  {
   "click": "this.showPopupPanoramaOverlay(this.popup_76843F65_798E_8771_41BB_82610C86C03A, {'pressedBackgroundOpacity':0.3,'rollOverBackgroundColor':['#DDDDDD','#EEEEEE','#FFFFFF'],'pressedIconColor':'#888888','rollOverBorderSize':0,'backgroundOpacity':0.3,'iconWidth':20,'borderSize':0,'pressedBackgroundColor':['#DDDDDD','#EEEEEE','#FFFFFF'],'iconHeight':20,'paddingBottom':5,'pressedBorderColor':'#000000','rollOverBackgroundColorDirection':'vertical','backgroundColorDirection':'vertical','iconColor':'#000000','rollOverBackgroundColorRatios':[0,0.09803921568627451,1],'paddingLeft':5,'pressedIconLineWidth':5,'pressedBorderSize':0,'rollOverBorderColor':'#000000','iconLineWidth':5,'rollOverBackgroundOpacity':0.3,'backgroundColorRatios':[0,0.09803921568627451,1],'rollOverIconHeight':20,'rollOverIconColor':'#666666','rollOverIconWidth':20,'pressedBackgroundColorDirection':'vertical','pressedIconWidth':20,'pressedIconHeight':20,'paddingRight':5,'pressedBackgroundColorRatios':[0,0.09803921568627451,1],'paddingTop':5,'rollOverIconLineWidth':5,'backgroundColor':['#DDDDDD','#EEEEEE','#FFFFFF'],'borderColor':'#000000'}, this.ImageResource_68A3FD68_799B_8B7E_41C2_259FAA6BAC64, null, null, null, null, false)",
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "rollOverDisplay": false,
 "enabledInCardboard": true,
 "items": [
  {
   "yaw": 159.85,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 50,
   "image": {
    "levels": [
     {
      "url": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_0_HS_7_0.png",
      "width": 102,
      "class": "ImageResourceLevel",
      "height": 112
     }
    ],
    "class": "ImageResource"
   },
   "pitch": -13.01,
   "hfov": 3.03
  }
 ],
 "id": "overlay_6BF1CD88_796A_131E_41AC_5E6FF5DFE5A9",
 "data": {
  "label": "Image"
 },
 "class": "HotspotPanoramaOverlay"
},
{
 "useHandCursor": true,
 "maps": [
  {
   "image": {
    "levels": [
     {
      "url": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_0_HS_8_0_0_map.gif",
      "width": 16,
      "class": "ImageResourceLevel",
      "height": 17
     }
    ],
    "class": "ImageResource"
   },
   "yaw": -155,
   "hfov": 3.34,
   "class": "HotspotPanoramaOverlayMap",
   "pitch": -6.19
  }
 ],
 "areas": [
  {
   "click": "this.showPopupPanoramaOverlay(this.popup_76355946_798B_88B2_41DD_AFBF91D1320D, {'pressedBackgroundOpacity':0.3,'rollOverBackgroundColor':['#DDDDDD','#EEEEEE','#FFFFFF'],'pressedIconColor':'#888888','rollOverBorderSize':0,'backgroundOpacity':0.3,'iconWidth':20,'borderSize':0,'pressedBackgroundColor':['#DDDDDD','#EEEEEE','#FFFFFF'],'iconHeight':20,'paddingBottom':5,'pressedBorderColor':'#000000','rollOverBackgroundColorDirection':'vertical','backgroundColorDirection':'vertical','iconColor':'#000000','rollOverBackgroundColorRatios':[0,0.09803921568627451,1],'paddingLeft':5,'pressedIconLineWidth':5,'pressedBorderSize':0,'rollOverBorderColor':'#000000','iconLineWidth':5,'rollOverBackgroundOpacity':0.3,'backgroundColorRatios':[0,0.09803921568627451,1],'rollOverIconHeight':20,'rollOverIconColor':'#666666','rollOverIconWidth':20,'pressedBackgroundColorDirection':'vertical','pressedIconWidth':20,'pressedIconHeight':20,'paddingRight':5,'pressedBackgroundColorRatios':[0,0.09803921568627451,1],'paddingTop':5,'rollOverIconLineWidth':5,'backgroundColor':['#DDDDDD','#EEEEEE','#FFFFFF'],'borderColor':'#000000'}, this.ImageResource_68A4BD69_799B_8B71_41B3_7C449F5669A6, null, null, null, null, false)",
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "rollOverDisplay": false,
 "enabledInCardboard": true,
 "items": [
  {
   "yaw": -155,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 50,
   "image": {
    "levels": [
     {
      "url": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_0_HS_8_0.png",
      "width": 111,
      "class": "ImageResourceLevel",
      "height": 118
     }
    ],
    "class": "ImageResource"
   },
   "pitch": -6.19,
   "hfov": 3.34
  }
 ],
 "id": "overlay_68B8F513_796A_1331_41D0_9D2EB2ED8709",
 "data": {
  "label": "Image"
 },
 "class": "HotspotPanoramaOverlay"
},
{
 "useHandCursor": true,
 "maps": [
  {
   "image": {
    "levels": [
     {
      "url": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_0_HS_9_0_0_map.gif",
      "width": 16,
      "class": "ImageResourceLevel",
      "height": 17
     }
    ],
    "class": "ImageResource"
   },
   "yaw": -162.29,
   "hfov": 3.35,
   "class": "HotspotPanoramaOverlayMap",
   "pitch": -4.59
  }
 ],
 "areas": [
  {
   "click": "this.showPopupPanoramaOverlay(this.popup_76365BC2_798A_8FB3_41D7_CA5C9A27B656, {'pressedBackgroundOpacity':0.3,'rollOverBackgroundColor':['#DDDDDD','#EEEEEE','#FFFFFF'],'pressedIconColor':'#888888','rollOverBorderSize':0,'backgroundOpacity':0.3,'iconWidth':20,'borderSize':0,'pressedBackgroundColor':['#DDDDDD','#EEEEEE','#FFFFFF'],'iconHeight':20,'paddingBottom':5,'pressedBorderColor':'#000000','rollOverBackgroundColorDirection':'vertical','backgroundColorDirection':'vertical','iconColor':'#000000','rollOverBackgroundColorRatios':[0,0.09803921568627451,1],'paddingLeft':5,'pressedIconLineWidth':5,'pressedBorderSize':0,'rollOverBorderColor':'#000000','iconLineWidth':5,'rollOverBackgroundOpacity':0.3,'backgroundColorRatios':[0,0.09803921568627451,1],'rollOverIconHeight':20,'rollOverIconColor':'#666666','rollOverIconWidth':20,'pressedBackgroundColorDirection':'vertical','pressedIconWidth':20,'pressedIconHeight':20,'paddingRight':5,'pressedBackgroundColorRatios':[0,0.09803921568627451,1],'paddingTop':5,'rollOverIconLineWidth':5,'backgroundColor':['#DDDDDD','#EEEEEE','#FFFFFF'],'borderColor':'#000000'}, this.ImageResource_68A58D6B_799B_8B72_419E_B70A85939243, null, null, null, null, false)",
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "rollOverDisplay": false,
 "enabledInCardboard": true,
 "items": [
  {
   "yaw": -162.29,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 50,
   "image": {
    "levels": [
     {
      "url": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_0_HS_9_0.png",
      "width": 111,
      "class": "ImageResourceLevel",
      "height": 118
     }
    ],
    "class": "ImageResource"
   },
   "pitch": -4.59,
   "hfov": 3.35
  }
 ],
 "id": "overlay_6B1264FC_796A_72F6_41CC_5783E166F811",
 "data": {
  "label": "Image"
 },
 "class": "HotspotPanoramaOverlay"
},
{
 "useHandCursor": true,
 "maps": [
  {
   "image": {
    "levels": [
     {
      "url": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_0_HS_10_0_0_map.gif",
      "width": 16,
      "class": "ImageResourceLevel",
      "height": 17
     }
    ],
    "class": "ImageResource"
   },
   "yaw": -162.4,
   "hfov": 3.35,
   "class": "HotspotPanoramaOverlayMap",
   "pitch": 3.15
  }
 ],
 "areas": [
  {
   "click": "this.showPopupPanoramaOverlay(this.popup_763FC8FB_798A_8951_41DA_C940055C8CA1, {'pressedBackgroundOpacity':0.3,'rollOverBackgroundColor':['#DDDDDD','#EEEEEE','#FFFFFF'],'pressedIconColor':'#888888','rollOverBorderSize':0,'backgroundOpacity':0.3,'iconWidth':20,'borderSize':0,'pressedBackgroundColor':['#DDDDDD','#EEEEEE','#FFFFFF'],'iconHeight':20,'paddingBottom':5,'pressedBorderColor':'#000000','rollOverBackgroundColorDirection':'vertical','backgroundColorDirection':'vertical','iconColor':'#000000','rollOverBackgroundColorRatios':[0,0.09803921568627451,1],'paddingLeft':5,'pressedIconLineWidth':5,'pressedBorderSize':0,'rollOverBorderColor':'#000000','iconLineWidth':5,'rollOverBackgroundOpacity':0.3,'backgroundColorRatios':[0,0.09803921568627451,1],'rollOverIconHeight':20,'rollOverIconColor':'#666666','rollOverIconWidth':20,'pressedBackgroundColorDirection':'vertical','pressedIconWidth':20,'pressedIconHeight':20,'paddingRight':5,'pressedBackgroundColorRatios':[0,0.09803921568627451,1],'paddingTop':5,'rollOverIconLineWidth':5,'backgroundColor':['#DDDDDD','#EEEEEE','#FFFFFF'],'borderColor':'#000000'}, this.ImageResource_68A65D6C_799B_8B77_41D5_E5F02E01DCDF, null, null, null, null, false)",
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "rollOverDisplay": false,
 "enabledInCardboard": true,
 "items": [
  {
   "yaw": -162.4,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 50,
   "image": {
    "levels": [
     {
      "url": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_0_HS_10_0.png",
      "width": 111,
      "class": "ImageResourceLevel",
      "height": 118
     }
    ],
    "class": "ImageResource"
   },
   "pitch": 3.15,
   "hfov": 3.35
  }
 ],
 "id": "overlay_6BC4A1DA_796A_1332_41B3_A7D8690C8AD3",
 "data": {
  "label": "Image"
 },
 "class": "HotspotPanoramaOverlay"
},
{
 "useHandCursor": true,
 "maps": [
  {
   "image": {
    "levels": [
     {
      "url": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_0_HS_11_0_0_map.gif",
      "width": 16,
      "class": "ImageResourceLevel",
      "height": 17
     }
    ],
    "class": "ImageResource"
   },
   "yaw": -162.18,
   "hfov": 3.28,
   "class": "HotspotPanoramaOverlayMap",
   "pitch": 12.27
  }
 ],
 "areas": [
  {
   "click": "this.showPopupPanoramaOverlay(this.popup_FDF5FA1E_EFE6_E7FA_4188_4AD7533BC2CB, {'pressedBackgroundOpacity':0.3,'rollOverBackgroundColor':['#DDDDDD','#EEEEEE','#FFFFFF'],'pressedIconColor':'#888888','rollOverBorderSize':0,'backgroundOpacity':0.3,'iconWidth':20,'borderSize':0,'pressedBackgroundColor':['#DDDDDD','#EEEEEE','#FFFFFF'],'iconHeight':20,'paddingBottom':5,'pressedBorderColor':'#000000','rollOverBackgroundColorDirection':'vertical','backgroundColorDirection':'vertical','iconColor':'#000000','rollOverBackgroundColorRatios':[0,0.09803921568627451,1],'paddingLeft':5,'pressedIconLineWidth':5,'pressedBorderSize':0,'rollOverBorderColor':'#000000','iconLineWidth':5,'rollOverBackgroundOpacity':0.3,'backgroundColorRatios':[0,0.09803921568627451,1],'rollOverIconHeight':20,'rollOverIconColor':'#666666','rollOverIconWidth':20,'pressedBackgroundColorDirection':'vertical','pressedIconWidth':20,'pressedIconHeight':20,'paddingRight':5,'pressedBackgroundColorRatios':[0,0.09803921568627451,1],'paddingTop':5,'rollOverIconLineWidth':5,'backgroundColor':['#DDDDDD','#EEEEEE','#FFFFFF'],'borderColor':'#000000'}, this.ImageResource_FD4689EA_EFE2_A45A_41DC_165EB5D17961, null, null, null, null, false)",
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "rollOverDisplay": false,
 "enabledInCardboard": true,
 "items": [
  {
   "yaw": -162.18,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 50,
   "image": {
    "levels": [
     {
      "url": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_0_HS_11_0.png",
      "width": 111,
      "class": "ImageResourceLevel",
      "height": 118
     }
    ],
    "class": "ImageResource"
   },
   "pitch": 12.27,
   "hfov": 3.28
  }
 ],
 "id": "overlay_6A7F8FB9_796A_2F7E_41D3_42123AC4714D",
 "data": {
  "label": "Image"
 },
 "class": "HotspotPanoramaOverlay"
},
{
 "useHandCursor": true,
 "maps": [
  {
   "image": {
    "levels": [
     {
      "url": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_0_HS_12_0_0_map.gif",
      "width": 16,
      "class": "ImageResourceLevel",
      "height": 17
     }
    ],
    "class": "ImageResource"
   },
   "yaw": -175.86,
   "hfov": 3.36,
   "class": "HotspotPanoramaOverlayMap",
   "pitch": 2.16
  }
 ],
 "areas": [
  {
   "click": "this.showPopupPanoramaOverlay(this.popup_766E42E3_798D_9971_41D2_BFAC812D47E6, {'pressedBackgroundOpacity':0.3,'rollOverBackgroundColor':['#DDDDDD','#EEEEEE','#FFFFFF'],'pressedIconColor':'#888888','rollOverBorderSize':0,'backgroundOpacity':0.3,'iconWidth':20,'borderSize':0,'pressedBackgroundColor':['#DDDDDD','#EEEEEE','#FFFFFF'],'iconHeight':20,'paddingBottom':5,'pressedBorderColor':'#000000','rollOverBackgroundColorDirection':'vertical','backgroundColorDirection':'vertical','iconColor':'#000000','rollOverBackgroundColorRatios':[0,0.09803921568627451,1],'paddingLeft':5,'pressedIconLineWidth':5,'pressedBorderSize':0,'rollOverBorderColor':'#000000','iconLineWidth':5,'rollOverBackgroundOpacity':0.3,'backgroundColorRatios':[0,0.09803921568627451,1],'rollOverIconHeight':20,'rollOverIconColor':'#666666','rollOverIconWidth':20,'pressedBackgroundColorDirection':'vertical','pressedIconWidth':20,'pressedIconHeight':20,'paddingRight':5,'pressedBackgroundColorRatios':[0,0.09803921568627451,1],'paddingTop':5,'rollOverIconLineWidth':5,'backgroundColor':['#DDDDDD','#EEEEEE','#FFFFFF'],'borderColor':'#000000'}, this.ImageResource_68A73D6E_799B_8B72_41CE_4FA01B8845E6, null, null, null, null, false)",
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "rollOverDisplay": false,
 "enabledInCardboard": true,
 "items": [
  {
   "yaw": -175.86,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 50,
   "image": {
    "levels": [
     {
      "url": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_0_HS_12_0.png",
      "width": 111,
      "class": "ImageResourceLevel",
      "height": 118
     }
    ],
    "class": "ImageResource"
   },
   "pitch": 2.16,
   "hfov": 3.36
  }
 ],
 "id": "overlay_6A178AD7_796A_3131_41C7_FB76A3DDFED2",
 "data": {
  "label": "Image"
 },
 "class": "HotspotPanoramaOverlay"
},
{
 "useHandCursor": true,
 "maps": [
  {
   "image": {
    "levels": [
     {
      "url": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_0_HS_13_0_0_map.gif",
      "width": 16,
      "class": "ImageResourceLevel",
      "height": 17
     }
    ],
    "class": "ImageResource"
   },
   "yaw": -172.51,
   "hfov": 3.34,
   "class": "HotspotPanoramaOverlayMap",
   "pitch": -6.63
  }
 ],
 "areas": [
  {
   "click": "this.showPopupPanoramaOverlay(this.popup_765D7BE6_798A_8F72_41C0_3A74AA99D3F1, {'pressedBackgroundOpacity':0.3,'rollOverBackgroundColor':['#DDDDDD','#EEEEEE','#FFFFFF'],'pressedIconColor':'#888888','rollOverBorderSize':0,'backgroundOpacity':0.3,'iconWidth':20,'borderSize':0,'pressedBackgroundColor':['#DDDDDD','#EEEEEE','#FFFFFF'],'iconHeight':20,'paddingBottom':5,'pressedBorderColor':'#000000','rollOverBackgroundColorDirection':'vertical','backgroundColorDirection':'vertical','iconColor':'#000000','rollOverBackgroundColorRatios':[0,0.09803921568627451,1],'paddingLeft':5,'pressedIconLineWidth':5,'pressedBorderSize':0,'rollOverBorderColor':'#000000','iconLineWidth':5,'rollOverBackgroundOpacity':0.3,'backgroundColorRatios':[0,0.09803921568627451,1],'rollOverIconHeight':20,'rollOverIconColor':'#666666','rollOverIconWidth':20,'pressedBackgroundColorDirection':'vertical','pressedIconWidth':20,'pressedIconHeight':20,'paddingRight':5,'pressedBackgroundColorRatios':[0,0.09803921568627451,1],'paddingTop':5,'rollOverIconLineWidth':5,'backgroundColor':['#DDDDDD','#EEEEEE','#FFFFFF'],'borderColor':'#000000'}, this.ImageResource_68A80D6E_799B_8B72_41B8_29D9B1ED38A5, null, null, null, null, false)",
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "rollOverDisplay": false,
 "enabledInCardboard": true,
 "items": [
  {
   "yaw": -172.51,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 50,
   "image": {
    "levels": [
     {
      "url": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_0_HS_13_0.png",
      "width": 111,
      "class": "ImageResourceLevel",
      "height": 118
     }
    ],
    "class": "ImageResource"
   },
   "pitch": -6.63,
   "hfov": 3.34
  }
 ],
 "id": "overlay_6B275282_7969_F112_41C1_930CCA9CE5E4",
 "data": {
  "label": "Image"
 },
 "class": "HotspotPanoramaOverlay"
},
{
 "useHandCursor": true,
 "maps": [
  {
   "image": {
    "levels": [
     {
      "url": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_0_HS_14_0_0_map.gif",
      "width": 16,
      "class": "ImageResourceLevel",
      "height": 17
     }
    ],
    "class": "ImageResource"
   },
   "yaw": -149.08,
   "hfov": 3.36,
   "class": "HotspotPanoramaOverlayMap",
   "pitch": 1.33
  }
 ],
 "areas": [
  {
   "click": "this.showPopupPanoramaOverlay(this.popup_762D2A32_798B_88D3_41D5_560043672137, {'pressedBackgroundOpacity':0.3,'rollOverBackgroundColor':['#DDDDDD','#EEEEEE','#FFFFFF'],'pressedIconColor':'#888888','rollOverBorderSize':0,'backgroundOpacity':0.3,'iconWidth':20,'borderSize':0,'pressedBackgroundColor':['#DDDDDD','#EEEEEE','#FFFFFF'],'iconHeight':20,'paddingBottom':5,'pressedBorderColor':'#000000','rollOverBackgroundColorDirection':'vertical','backgroundColorDirection':'vertical','iconColor':'#000000','rollOverBackgroundColorRatios':[0,0.09803921568627451,1],'paddingLeft':5,'pressedIconLineWidth':5,'pressedBorderSize':0,'rollOverBorderColor':'#000000','iconLineWidth':5,'rollOverBackgroundOpacity':0.3,'backgroundColorRatios':[0,0.09803921568627451,1],'rollOverIconHeight':20,'rollOverIconColor':'#666666','rollOverIconWidth':20,'pressedBackgroundColorDirection':'vertical','pressedIconWidth':20,'pressedIconHeight':20,'paddingRight':5,'pressedBackgroundColorRatios':[0,0.09803921568627451,1],'paddingTop':5,'rollOverIconLineWidth':5,'backgroundColor':['#DDDDDD','#EEEEEE','#FFFFFF'],'borderColor':'#000000'}, this.ImageResource_68A85D6F_799B_8B71_41DD_893C604BF300, null, null, null, null, false)",
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "rollOverDisplay": false,
 "enabledInCardboard": true,
 "items": [
  {
   "yaw": -149.08,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 50,
   "image": {
    "levels": [
     {
      "url": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_0_HS_14_0.png",
      "width": 111,
      "class": "ImageResourceLevel",
      "height": 118
     }
    ],
    "class": "ImageResource"
   },
   "pitch": 1.33,
   "hfov": 3.36
  }
 ],
 "id": "overlay_6AB40376_7966_37F2_41BB_91B69025F530",
 "data": {
  "label": "Image"
 },
 "class": "HotspotPanoramaOverlay"
},
{
 "useHandCursor": true,
 "maps": [
  {
   "image": {
    "levels": [
     {
      "url": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_0_HS_15_0_0_map.gif",
      "width": 16,
      "class": "ImageResourceLevel",
      "height": 17
     }
    ],
    "class": "ImageResource"
   },
   "yaw": 175.13,
   "hfov": 3.02,
   "class": "HotspotPanoramaOverlayMap",
   "pitch": -13.89
  }
 ],
 "areas": [
  {
   "click": "this.showPopupPanoramaOverlay(this.popup_696EE9D2_798E_8B52_41D6_2D020A5B5C72, {'pressedBackgroundOpacity':0.3,'rollOverBackgroundColor':['#DDDDDD','#EEEEEE','#FFFFFF'],'pressedIconColor':'#888888','rollOverBorderSize':0,'backgroundOpacity':0.3,'iconWidth':20,'borderSize':0,'pressedBackgroundColor':['#DDDDDD','#EEEEEE','#FFFFFF'],'iconHeight':20,'paddingBottom':5,'pressedBorderColor':'#000000','rollOverBackgroundColorDirection':'vertical','backgroundColorDirection':'vertical','iconColor':'#000000','rollOverBackgroundColorRatios':[0,0.09803921568627451,1],'paddingLeft':5,'pressedIconLineWidth':5,'pressedBorderSize':0,'rollOverBorderColor':'#000000','iconLineWidth':5,'rollOverBackgroundOpacity':0.3,'backgroundColorRatios':[0,0.09803921568627451,1],'rollOverIconHeight':20,'rollOverIconColor':'#666666','rollOverIconWidth':20,'pressedBackgroundColorDirection':'vertical','pressedIconWidth':20,'pressedIconHeight':20,'paddingRight':5,'pressedBackgroundColorRatios':[0,0.09803921568627451,1],'paddingTop':5,'rollOverIconLineWidth':5,'backgroundColor':['#DDDDDD','#EEEEEE','#FFFFFF'],'borderColor':'#000000'}, this.ImageResource_68A91D71_799B_8B6E_41CC_A309AC36F7EF, null, null, null, null, false)",
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "rollOverDisplay": false,
 "enabledInCardboard": true,
 "items": [
  {
   "yaw": 175.13,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 50,
   "image": {
    "levels": [
     {
      "url": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_0_HS_15_0.png",
      "width": 102,
      "class": "ImageResourceLevel",
      "height": 112
     }
    ],
    "class": "ImageResource"
   },
   "pitch": -13.89,
   "hfov": 3.02
  }
 ],
 "id": "overlay_6D509E9D_7966_1131_41C6_4DC442A2A994",
 "data": {
  "label": "Image"
 },
 "class": "HotspotPanoramaOverlay"
},
{
 "useHandCursor": true,
 "maps": [
  {
   "image": {
    "levels": [
     {
      "url": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_0_HS_17_0_0_map.gif",
      "width": 16,
      "class": "ImageResourceLevel",
      "height": 17
     }
    ],
    "class": "ImageResource"
   },
   "yaw": -73.87,
   "hfov": 3.44,
   "class": "HotspotPanoramaOverlayMap",
   "pitch": -1.06
  }
 ],
 "areas": [
  {
   "click": "this.startPanoramaWithCamera(this.panorama_732A663F_795A_1172_41DA_08FB976B5F29, this.camera_E7E95651_FCC9_C13B_41EE_738C77D904A9); this.mainPlayList.set('selectedIndex', 11)",
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "rollOverDisplay": false,
 "enabledInCardboard": true,
 "items": [
  {
   "yaw": -73.87,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 50,
   "image": {
    "levels": [
     {
      "url": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_0_HS_17_0.png",
      "width": 113,
      "class": "ImageResourceLevel",
      "height": 126
     }
    ],
    "class": "ImageResource"
   },
   "pitch": -1.06,
   "hfov": 3.44
  }
 ],
 "id": "overlay_88E9FD3A_8644_E592_41C5_94A6DAE5EEAB",
 "data": {
  "label": "Image"
 },
 "class": "HotspotPanoramaOverlay"
},
{
 "useHandCursor": true,
 "maps": [
  {
   "image": {
    "levels": [
     {
      "url": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_0_HS_18_1_0_map.gif",
      "width": 87,
      "class": "ImageResourceLevel",
      "height": 71
     }
    ],
    "class": "ImageResource"
   },
   "yaw": -154.91,
   "hfov": 5.29,
   "class": "HotspotPanoramaOverlayMap",
   "pitch": -6.18
  }
 ],
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "toolTip": "Sertifikat FKIP UNILA",
   "mapColor": "#FF0000"
  }
 ],
 "rollOverDisplay": true,
 "enabledInCardboard": true,
 "items": [
  {
   "yaw": -154.91,
   "class": "HotspotPanoramaOverlayImage",
   "roll": 0,
   "distance": 50,
   "image": {
    "levels": [
     {
      "url": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_0_HS_18_0.png",
      "width": 175,
      "class": "ImageResourceLevel",
      "height": 142
     }
    ],
    "class": "ImageResource"
   },
   "pitch": -6.18,
   "hfov": 5.29
  }
 ],
 "id": "overlay_FC970083_EFE5_64CA_41EB_0B75F6C33554",
 "data": {
  "label": "Polygon"
 },
 "class": "HotspotPanoramaOverlay"
},
{
 "useHandCursor": true,
 "maps": [
  {
   "image": {
    "levels": [
     {
      "url": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_0_HS_20_1_0_map.gif",
      "width": 121,
      "class": "ImageResourceLevel",
      "height": 102
     }
    ],
    "class": "ImageResource"
   },
   "yaw": -149.11,
   "hfov": 7.33,
   "class": "HotspotPanoramaOverlayMap",
   "pitch": 1.5
  }
 ],
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "toolTip": "Maklumat Pelayanan Informasi",
   "mapColor": "#FF0000"
  }
 ],
 "rollOverDisplay": true,
 "enabledInCardboard": true,
 "items": [
  {
   "yaw": -149.11,
   "class": "HotspotPanoramaOverlayImage",
   "roll": 0,
   "distance": 50,
   "image": {
    "levels": [
     {
      "url": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_0_HS_20_0.png",
      "width": 242,
      "class": "ImageResourceLevel",
      "height": 205
     }
    ],
    "class": "ImageResource"
   },
   "pitch": 1.5,
   "hfov": 7.33
  }
 ],
 "id": "overlay_FCE1CC1A_EFE3_E3FA_41C0_AA862B7306A7",
 "data": {
  "label": "Polygon"
 },
 "class": "HotspotPanoramaOverlay"
},
{
 "useHandCursor": true,
 "maps": [
  {
   "image": {
    "levels": [
     {
      "url": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_0_HS_21_1_0_map.gif",
      "width": 150,
      "class": "ImageResourceLevel",
      "height": 126
     }
    ],
    "class": "ImageResource"
   },
   "yaw": -162.47,
   "hfov": 9.06,
   "class": "HotspotPanoramaOverlayMap",
   "pitch": 3.38
  }
 ],
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "toolTip": "Sertifikat Peresmian Unit Layanan Terpadu",
   "mapColor": "#FF0000"
  }
 ],
 "rollOverDisplay": true,
 "enabledInCardboard": true,
 "items": [
  {
   "yaw": -162.47,
   "class": "HotspotPanoramaOverlayImage",
   "roll": 0,
   "distance": 50,
   "image": {
    "levels": [
     {
      "url": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_0_HS_21_0.png",
      "width": 300,
      "class": "ImageResourceLevel",
      "height": 253
     }
    ],
    "class": "ImageResource"
   },
   "pitch": 3.38,
   "hfov": 9.06
  }
 ],
 "id": "overlay_FCBEAF66_EFE2_9C4A_41E5_F5E1E32859AF",
 "data": {
  "label": "Polygon"
 },
 "class": "HotspotPanoramaOverlay"
},
{
 "useHandCursor": true,
 "maps": [
  {
   "image": {
    "levels": [
     {
      "url": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_0_HS_22_1_0_map.gif",
      "width": 91,
      "class": "ImageResourceLevel",
      "height": 135
     }
    ],
    "class": "ImageResource"
   },
   "yaw": -162.45,
   "hfov": 5.56,
   "class": "HotspotPanoramaOverlayMap",
   "pitch": -4.49
  }
 ],
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "toolTip": "Poster 5S",
   "mapColor": "#FF0000"
  }
 ],
 "rollOverDisplay": true,
 "enabledInCardboard": true,
 "items": [
  {
   "yaw": -162.45,
   "class": "HotspotPanoramaOverlayImage",
   "roll": 0,
   "distance": 50,
   "image": {
    "levels": [
     {
      "url": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_0_HS_22_0.png",
      "width": 183,
      "class": "ImageResourceLevel",
      "height": 271
     }
    ],
    "class": "ImageResource"
   },
   "pitch": -4.49,
   "hfov": 5.56
  }
 ],
 "id": "overlay_FC3FCF08_EFE5_9DC6_41E9_8B69F6C70BF9",
 "data": {
  "label": "Polygon"
 },
 "class": "HotspotPanoramaOverlay"
},
{
 "useHandCursor": true,
 "maps": [
  {
   "image": {
    "levels": [
     {
      "url": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_0_HS_23_1_0_map.gif",
      "width": 102,
      "class": "ImageResourceLevel",
      "height": 79
     }
    ],
    "class": "ImageResource"
   },
   "yaw": -172.65,
   "hfov": 6.16,
   "class": "HotspotPanoramaOverlayMap",
   "pitch": -6.6
  }
 ],
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "toolTip": "Sertifikat FKIP UNILA",
   "mapColor": "#FF0000"
  }
 ],
 "rollOverDisplay": true,
 "enabledInCardboard": true,
 "items": [
  {
   "yaw": -172.65,
   "class": "HotspotPanoramaOverlayImage",
   "roll": 0,
   "distance": 50,
   "image": {
    "levels": [
     {
      "url": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_0_HS_23_0.png",
      "width": 204,
      "class": "ImageResourceLevel",
      "height": 158
     }
    ],
    "class": "ImageResource"
   },
   "pitch": -6.6,
   "hfov": 6.16
  }
 ],
 "id": "overlay_FB2D8081_EFE6_A4C6_41EC_7B24528FE787",
 "data": {
  "label": "Polygon"
 },
 "class": "HotspotPanoramaOverlay"
},
{
 "useHandCursor": true,
 "maps": [
  {
   "image": {
    "levels": [
     {
      "url": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_0_HS_24_1_0_map.gif",
      "width": 144,
      "class": "ImageResourceLevel",
      "height": 105
     }
    ],
    "class": "ImageResource"
   },
   "yaw": -175.8,
   "hfov": 8.75,
   "class": "HotspotPanoramaOverlayMap",
   "pitch": 2.21
  }
 ],
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "toolTip": "Maklumat Pelayanan",
   "mapColor": "#FF0000"
  }
 ],
 "rollOverDisplay": true,
 "enabledInCardboard": true,
 "items": [
  {
   "yaw": -175.8,
   "class": "HotspotPanoramaOverlayImage",
   "roll": 0,
   "distance": 50,
   "image": {
    "levels": [
     {
      "url": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_0_HS_24_0.png",
      "width": 289,
      "class": "ImageResourceLevel",
      "height": 210
     }
    ],
    "class": "ImageResource"
   },
   "pitch": 2.21,
   "hfov": 8.75
  }
 ],
 "id": "overlay_FCC09307_EFE6_A5CA_4192_A8797A2D049C",
 "data": {
  "label": "Polygon"
 },
 "class": "HotspotPanoramaOverlay"
},
{
 "useHandCursor": true,
 "maps": [
  {
   "image": {
    "levels": [
     {
      "url": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_0_HS_25_1_0_map.gif",
      "width": 200,
      "class": "ImageResourceLevel",
      "height": 133
     }
    ],
    "class": "ImageResource"
   },
   "yaw": -162.12,
   "hfov": 12.42,
   "class": "HotspotPanoramaOverlayMap",
   "pitch": 12.45
  }
 ],
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "toolTip": "Layar Monitor Layar Antrian",
   "mapColor": "#FF0000"
  }
 ],
 "rollOverDisplay": true,
 "enabledInCardboard": true,
 "items": [
  {
   "yaw": -162.12,
   "class": "HotspotPanoramaOverlayImage",
   "roll": 0,
   "distance": 50,
   "image": {
    "levels": [
     {
      "url": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_0_HS_25_0.png",
      "width": 412,
      "class": "ImageResourceLevel",
      "height": 274
     }
    ],
    "class": "ImageResource"
   },
   "pitch": 12.45,
   "hfov": 12.42
  }
 ],
 "id": "overlay_FBE86446_EFE7_EC4A_41E0_AE2F0B940342",
 "data": {
  "label": "Polygon"
 },
 "class": "HotspotPanoramaOverlay"
},
{
 "useHandCursor": true,
 "maps": [
  {
   "image": {
    "levels": [
     {
      "url": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_0_HS_26_1_0_map.gif",
      "width": 48,
      "class": "ImageResourceLevel",
      "height": 84
     }
    ],
    "class": "ImageResource"
   },
   "yaw": -137.36,
   "hfov": 2.91,
   "class": "HotspotPanoramaOverlayMap",
   "pitch": 2.06
  }
 ],
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "rollOverDisplay": true,
 "enabledInCardboard": true,
 "items": [
  {
   "yaw": -137.36,
   "class": "HotspotPanoramaOverlayImage",
   "roll": 0,
   "distance": 50,
   "image": {
    "levels": [
     {
      "url": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_0_HS_26_0.png",
      "width": 96,
      "class": "ImageResourceLevel",
      "height": 169
     }
    ],
    "class": "ImageResource"
   },
   "pitch": 2.06,
   "hfov": 2.91
  }
 ],
 "id": "overlay_FD648B56_EFE7_644A_41C5_9A41B086D22F",
 "data": {
  "label": "Polygon"
 },
 "class": "HotspotPanoramaOverlay"
},
{
 "useHandCursor": true,
 "maps": [
  {
   "image": {
    "levels": [
     {
      "url": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_0_HS_27_1_0_map.gif",
      "width": 78,
      "class": "ImageResourceLevel",
      "height": 199
     }
    ],
    "class": "ImageResource"
   },
   "yaw": -139.74,
   "hfov": 9.27,
   "class": "HotspotPanoramaOverlayMap",
   "pitch": -12.61
  }
 ],
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "toolTip": "Informasi Kalender Akademik",
   "mapColor": "#FF0000"
  }
 ],
 "rollOverDisplay": true,
 "enabledInCardboard": true,
 "items": [
  {
   "yaw": -139.74,
   "class": "HotspotPanoramaOverlayImage",
   "roll": 0,
   "distance": 50,
   "image": {
    "levels": [
     {
      "url": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_0_HS_27_0.png",
      "width": 307,
      "class": "ImageResourceLevel",
      "height": 781
     }
    ],
    "class": "ImageResource"
   },
   "pitch": -12.61,
   "hfov": 9.27
  }
 ],
 "id": "overlay_FBE1CAD6_EFE5_644A_41E1_2A81DEB5A36A",
 "data": {
  "label": "Polygon"
 },
 "class": "HotspotPanoramaOverlay"
},
{
 "useHandCursor": true,
 "maps": [
  {
   "image": {
    "levels": [
     {
      "url": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_0_HS_28_1_0_map.gif",
      "width": 98,
      "class": "ImageResourceLevel",
      "height": 196
     }
    ],
    "class": "ImageResource"
   },
   "yaw": -130.75,
   "hfov": 5.98,
   "class": "HotspotPanoramaOverlayMap",
   "pitch": -2.05
  }
 ],
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "rollOverDisplay": true,
 "enabledInCardboard": true,
 "items": [
  {
   "yaw": -130.75,
   "class": "HotspotPanoramaOverlayImage",
   "roll": 0,
   "distance": 50,
   "image": {
    "levels": [
     {
      "url": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_0_HS_28_0.png",
      "width": 197,
      "class": "ImageResourceLevel",
      "height": 392
     }
    ],
    "class": "ImageResource"
   },
   "pitch": -2.05,
   "hfov": 5.98
  }
 ],
 "id": "overlay_FC9CEC72_EFE5_7C4A_41E5_3CCA46BC076D",
 "data": {
  "label": "Polygon"
 },
 "class": "HotspotPanoramaOverlay"
},
{
 "useHandCursor": true,
 "maps": [
  {
   "image": {
    "levels": [
     {
      "url": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_0_HS_16_0_0_map.gif",
      "width": 16,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ],
    "class": "ImageResource"
   },
   "yaw": -130.64,
   "hfov": 2.72,
   "class": "HotspotPanoramaOverlayMap",
   "pitch": -1.42
  }
 ],
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "toolTip": "Ruangan Bagian Umum dan Keuangan",
   "mapColor": "#FF0000"
  }
 ],
 "rollOverDisplay": false,
 "enabledInCardboard": true,
 "items": [
  {
   "yaw": -130.64,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 50,
   "image": {
    "levels": [
     {
      "url": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_0_HS_16_0.png",
      "width": 89,
      "class": "ImageResourceLevel",
      "height": 85
     }
    ],
    "class": "ImageResource"
   },
   "pitch": -1.42,
   "hfov": 2.72
  }
 ],
 "id": "overlay_88370818_8647_6B9E_41C5_6707AC2697D3",
 "data": {
  "label": "Image"
 },
 "class": "HotspotPanoramaOverlay"
},
{
 "useHandCursor": true,
 "maps": [
  {
   "image": {
    "levels": [
     {
      "url": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_0_HS_29_0_0_map.gif",
      "width": 64,
      "class": "ImageResourceLevel",
      "height": 15
     }
    ],
    "class": "ImageResource"
   },
   "yaw": -89.8,
   "hfov": 58.45,
   "class": "HotspotPanoramaOverlayMap",
   "pitch": 14.92
  }
 ],
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "rollOverDisplay": false,
 "enabledInCardboard": true,
 "items": [
  {
   "yaw": -89.8,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 50,
   "image": {
    "levels": [
     {
      "url": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_0_HS_29_0.png",
      "width": 1999,
      "class": "ImageResourceLevel",
      "height": 499
     }
    ],
    "class": "ImageResource"
   },
   "pitch": 14.92,
   "hfov": 58.45
  }
 ],
 "id": "overlay_E5F4907C_F01D_643E_41CC_495C74DF2233",
 "data": {
  "label": "Image"
 },
 "class": "HotspotPanoramaOverlay"
},
{
 "useHandCursor": true,
 "maps": [
  {
   "image": {
    "levels": [
     {
      "url": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_0_HS_30_1_0_map.gif",
      "width": 87,
      "class": "ImageResourceLevel",
      "height": 200
     }
    ],
    "class": "ImageResource"
   },
   "yaw": 159.67,
   "hfov": 12.23,
   "class": "HotspotPanoramaOverlayMap",
   "pitch": -14.95
  }
 ],
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "toolTip": "Banner Informasi Larangan Judi Online",
   "mapColor": "#FF0000"
  }
 ],
 "rollOverDisplay": true,
 "enabledInCardboard": true,
 "items": [
  {
   "yaw": 159.67,
   "class": "HotspotPanoramaOverlayImage",
   "roll": 0,
   "distance": 50,
   "image": {
    "levels": [
     {
      "url": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_0_HS_30_0.png",
      "width": 405,
      "class": "ImageResourceLevel",
      "height": 928
     }
    ],
    "class": "ImageResource"
   },
   "pitch": -14.95,
   "hfov": 12.23
  }
 ],
 "id": "overlay_E4D4A8F2_F027_A44A_41EC_B45AE1895D95",
 "data": {
  "label": "Polygon"
 },
 "class": "HotspotPanoramaOverlay"
},
{
 "useHandCursor": true,
 "maps": [
  {
   "image": {
    "levels": [
     {
      "url": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_0_HS_31_1_0_map.gif",
      "width": 76,
      "class": "ImageResourceLevel",
      "height": 200
     }
    ],
    "class": "ImageResource"
   },
   "yaw": 174.96,
   "hfov": 9.26,
   "class": "HotspotPanoramaOverlayMap",
   "pitch": -17.53
  }
 ],
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "toolTip": "Alat Pencetak Nomer Antrian",
   "mapColor": "#FF0000"
  }
 ],
 "rollOverDisplay": true,
 "enabledInCardboard": true,
 "items": [
  {
   "yaw": 174.96,
   "class": "HotspotPanoramaOverlayImage",
   "roll": 0,
   "distance": 50,
   "image": {
    "levels": [
     {
      "url": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_0_HS_31_0.png",
      "width": 306,
      "class": "ImageResourceLevel",
      "height": 803
     }
    ],
    "class": "ImageResource"
   },
   "pitch": -17.53,
   "hfov": 9.26
  }
 ],
 "id": "overlay_E4E4628C_F022_E4DE_41D5_6270E91A43EC",
 "data": {
  "label": "Polygon"
 },
 "class": "HotspotPanoramaOverlay"
},
{
 "useHandCursor": true,
 "maps": [
  {
   "image": {
    "levels": [
     {
      "url": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_0_HS_32_1_0_map.gif",
      "width": 200,
      "class": "ImageResourceLevel",
      "height": 136
     }
    ],
    "class": "ImageResource"
   },
   "yaw": -60.43,
   "hfov": 53.79,
   "class": "HotspotPanoramaOverlayMap",
   "pitch": -48.1
  }
 ],
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "toolTip": "Kursi Tunggu",
   "mapColor": "#FF0000"
  }
 ],
 "rollOverDisplay": true,
 "enabledInCardboard": true,
 "items": [
  {
   "yaw": -60.43,
   "class": "HotspotPanoramaOverlayImage",
   "roll": 0,
   "distance": 50,
   "image": {
    "levels": [
     {
      "url": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_0_HS_32_0.png",
      "width": 1921,
      "class": "ImageResourceLevel",
      "height": 1307
     }
    ],
    "class": "ImageResource"
   },
   "pitch": -48.1,
   "hfov": 53.79
  }
 ],
 "id": "overlay_E57B0517_F02E_ADCA_41E1_D176CBE142F8",
 "data": {
  "label": "Polygon"
 },
 "class": "HotspotPanoramaOverlay"
},
{
 "useHandCursor": true,
 "maps": [
  {
   "image": {
    "levels": [
     {
      "url": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_0_HS_33_1_6_map.gif",
      "width": 200,
      "class": "ImageResourceLevel",
      "height": 156
     }
    ],
    "class": "ImageResource"
   },
   "yaw": -123.71,
   "hfov": 48.91,
   "class": "HotspotPanoramaOverlayMap",
   "pitch": -48.96
  }
 ],
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "toolTip": "Kursi Tunggu",
   "mapColor": "#FF0000"
  }
 ],
 "rollOverDisplay": true,
 "enabledInCardboard": true,
 "items": [
  {
   "yaw": -123.71,
   "class": "HotspotPanoramaOverlayImage",
   "roll": 0,
   "distance": 50,
   "image": {
    "levels": [
     {
      "url": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_0_HS_33_0.png",
      "width": 1723,
      "class": "ImageResourceLevel",
      "height": 1350
     }
    ],
    "class": "ImageResource"
   },
   "pitch": -48.96,
   "hfov": 48.91
  }
 ],
 "id": "overlay_E4A07B5A_F02D_A47A_41DD_1440456DCEE4",
 "data": {
  "label": "Polygon"
 },
 "class": "HotspotPanoramaOverlay"
},
{
 "useHandCursor": true,
 "maps": [
  {
   "image": {
    "levels": [
     {
      "url": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_0_HS_34_1_6_map.gif",
      "width": 200,
      "class": "ImageResourceLevel",
      "height": 146
     }
    ],
    "class": "ImageResource"
   },
   "yaw": 127.43,
   "hfov": 46.35,
   "class": "HotspotPanoramaOverlayMap",
   "pitch": -44.07
  }
 ],
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "toolTip": "Kursi Tunggu",
   "mapColor": "#FF0000"
  }
 ],
 "rollOverDisplay": true,
 "enabledInCardboard": true,
 "items": [
  {
   "yaw": 127.43,
   "class": "HotspotPanoramaOverlayImage",
   "roll": 0,
   "distance": 50,
   "image": {
    "levels": [
     {
      "url": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_0_HS_34_0.png",
      "width": 1621,
      "class": "ImageResourceLevel",
      "height": 1190
     }
    ],
    "class": "ImageResource"
   },
   "pitch": -44.07,
   "hfov": 46.35
  }
 ],
 "id": "overlay_E436F5B5_F023_6CCE_41DB_C5944A4EBE5D",
 "data": {
  "label": "Polygon"
 },
 "class": "HotspotPanoramaOverlay"
},
{
 "useHandCursor": true,
 "maps": [
  {
   "image": {
    "levels": [
     {
      "url": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_0_HS_35_1_6_map.gif",
      "width": 200,
      "class": "ImageResourceLevel",
      "height": 143
     }
    ],
    "class": "ImageResource"
   },
   "yaw": 68.6,
   "hfov": 51.22,
   "class": "HotspotPanoramaOverlayMap",
   "pitch": -45.83
  }
 ],
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "rollOverDisplay": true,
 "enabledInCardboard": true,
 "items": [
  {
   "yaw": 68.6,
   "class": "HotspotPanoramaOverlayImage",
   "roll": 0,
   "distance": 50,
   "image": {
    "levels": [
     {
      "url": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_0_HS_35_0.png",
      "width": 1816,
      "class": "ImageResourceLevel",
      "height": 1300
     }
    ],
    "class": "ImageResource"
   },
   "pitch": -45.83,
   "hfov": 51.22
  }
 ],
 "id": "overlay_E4CE8B0D_F022_A5D8_41E6_448510FC347D",
 "data": {
  "label": "Polygon"
 },
 "class": "HotspotPanoramaOverlay"
},
{
 "useHandCursor": true,
 "maps": [
  {
   "image": {
    "levels": [
     {
      "url": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_0_HS_36_1_6_map.gif",
      "width": 124,
      "class": "ImageResourceLevel",
      "height": 109
     }
    ],
    "class": "ImageResource"
   },
   "yaw": -23.66,
   "hfov": 7.53,
   "class": "HotspotPanoramaOverlayMap",
   "pitch": -11.86
  }
 ],
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "toolTip": "Kursi Tunggu",
   "mapColor": "#FF0000"
  }
 ],
 "rollOverDisplay": true,
 "enabledInCardboard": true,
 "items": [
  {
   "yaw": -23.66,
   "class": "HotspotPanoramaOverlayImage",
   "roll": 0,
   "distance": 50,
   "image": {
    "levels": [
     {
      "url": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_0_HS_36_0.png",
      "width": 249,
      "class": "ImageResourceLevel",
      "height": 219
     }
    ],
    "class": "ImageResource"
   },
   "pitch": -11.86,
   "hfov": 7.53
  }
 ],
 "id": "overlay_E5385977_F026_A44A_41C7_70731A630C73",
 "data": {
  "label": "Polygon"
 },
 "class": "HotspotPanoramaOverlay"
},
{
 "useHandCursor": true,
 "maps": [
  {
   "image": {
    "levels": [
     {
      "url": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_0_HS_37_1_6_map.gif",
      "width": 124,
      "class": "ImageResourceLevel",
      "height": 105
     }
    ],
    "class": "ImageResource"
   },
   "yaw": -18.15,
   "hfov": 7.5,
   "class": "HotspotPanoramaOverlayMap",
   "pitch": -11.96
  }
 ],
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "rollOverDisplay": true,
 "enabledInCardboard": true,
 "items": [
  {
   "yaw": -18.15,
   "class": "HotspotPanoramaOverlayImage",
   "roll": 0,
   "distance": 50,
   "image": {
    "levels": [
     {
      "url": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_0_HS_37_0.png",
      "width": 248,
      "class": "ImageResourceLevel",
      "height": 211
     }
    ],
    "class": "ImageResource"
   },
   "pitch": -11.96,
   "hfov": 7.5
  }
 ],
 "id": "overlay_E628C8FC_F026_E43E_41E0_1A90A8BB5E4A",
 "data": {
  "label": "Polygon"
 },
 "class": "HotspotPanoramaOverlay"
},
{
 "useHandCursor": true,
 "maps": [
  {
   "image": {
    "levels": [
     {
      "url": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_0_HS_38_1_6_map.gif",
      "width": 115,
      "class": "ImageResourceLevel",
      "height": 105
     }
    ],
    "class": "ImageResource"
   },
   "yaw": -6.39,
   "hfov": 7.01,
   "class": "HotspotPanoramaOverlayMap",
   "pitch": -12.29
  }
 ],
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "toolTip": "Kursi Tunggu",
   "mapColor": "#FF0000"
  }
 ],
 "rollOverDisplay": true,
 "enabledInCardboard": true,
 "items": [
  {
   "yaw": -6.39,
   "class": "HotspotPanoramaOverlayImage",
   "roll": 0,
   "distance": 50,
   "image": {
    "levels": [
     {
      "url": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_0_HS_38_0.png",
      "width": 231,
      "class": "ImageResourceLevel",
      "height": 210
     }
    ],
    "class": "ImageResource"
   },
   "pitch": -12.29,
   "hfov": 7.01
  }
 ],
 "id": "overlay_E6040789_F025_ECC6_41C9_9CE4AFEF96D1",
 "data": {
  "label": "Polygon"
 },
 "class": "HotspotPanoramaOverlay"
},
{
 "useHandCursor": true,
 "maps": [
  {
   "image": {
    "levels": [
     {
      "url": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_0_HS_39_0_0_map.gif",
      "width": 16,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ],
    "class": "ImageResource"
   },
   "yaw": -61.06,
   "hfov": 3.49,
   "class": "HotspotPanoramaOverlayMap",
   "pitch": -14.45
  }
 ],
 "areas": [
  {
   "click": "this.showPopupPanoramaOverlay(this.popup_E9872091_FCD9_413B_41BD_0CEF9DF56B4F, {'pressedBackgroundOpacity':0.3,'rollOverBackgroundColor':['#DDDDDD','#EEEEEE','#FFFFFF'],'pressedIconColor':'#888888','rollOverBorderSize':0,'backgroundOpacity':0.3,'iconWidth':20,'borderSize':0,'pressedBackgroundColor':['#DDDDDD','#EEEEEE','#FFFFFF'],'iconHeight':20,'paddingBottom':5,'pressedBorderColor':'#000000','rollOverBackgroundColorDirection':'vertical','backgroundColorDirection':'vertical','iconColor':'#000000','rollOverBackgroundColorRatios':[0,0.09803921568627451,1],'paddingLeft':5,'pressedIconLineWidth':5,'pressedBorderSize':0,'rollOverBorderColor':'#000000','iconLineWidth':5,'rollOverBackgroundOpacity':0.3,'backgroundColorRatios':[0,0.09803921568627451,1],'rollOverIconHeight':20,'rollOverIconColor':'#666666','rollOverIconWidth':20,'pressedBackgroundColorDirection':'vertical','pressedIconWidth':20,'pressedIconHeight':20,'paddingRight':5,'pressedBackgroundColorRatios':[0,0.09803921568627451,1],'paddingTop':5,'rollOverIconLineWidth':5,'backgroundColor':['#DDDDDD','#EEEEEE','#FFFFFF'],'borderColor':'#000000'}, this.ImageResource_EE9784A3_FCD8_C11E_41C7_02AB60C8D870, null, null, null, null, false)",
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "rollOverDisplay": false,
 "enabledInCardboard": true,
 "items": [
  {
   "yaw": -61.06,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 50,
   "image": {
    "levels": [
     {
      "url": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_0_HS_39_0.png",
      "width": 118,
      "class": "ImageResourceLevel",
      "height": 118
     }
    ],
    "class": "ImageResource"
   },
   "pitch": -14.45,
   "hfov": 3.49
  }
 ],
 "id": "overlay_E9838821_FCC9_C11A_41D2_6DFFC09FC092",
 "data": {
  "label": "Image"
 },
 "class": "HotspotPanoramaOverlay"
},
{
 "useHandCursor": true,
 "maps": [
  {
   "image": {
    "levels": [
     {
      "url": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_0_HS_40_0_0_map.gif",
      "width": 16,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ],
    "class": "ImageResource"
   },
   "yaw": -84.31,
   "hfov": 3.46,
   "class": "HotspotPanoramaOverlayMap",
   "pitch": -15.85
  }
 ],
 "areas": [
  {
   "click": "this.showPopupPanoramaOverlay(this.popup_E9D9B055_FCD9_C13B_41D7_72D0D6D3BD06, {'pressedBackgroundOpacity':0.3,'rollOverBackgroundColor':['#DDDDDD','#EEEEEE','#FFFFFF'],'pressedIconColor':'#888888','rollOverBorderSize':0,'backgroundOpacity':0.3,'iconWidth':20,'borderSize':0,'pressedBackgroundColor':['#DDDDDD','#EEEEEE','#FFFFFF'],'iconHeight':20,'paddingBottom':5,'pressedBorderColor':'#000000','rollOverBackgroundColorDirection':'vertical','backgroundColorDirection':'vertical','iconColor':'#000000','rollOverBackgroundColorRatios':[0,0.09803921568627451,1],'paddingLeft':5,'pressedIconLineWidth':5,'pressedBorderSize':0,'rollOverBorderColor':'#000000','iconLineWidth':5,'rollOverBackgroundOpacity':0.3,'backgroundColorRatios':[0,0.09803921568627451,1],'rollOverIconHeight':20,'rollOverIconColor':'#666666','rollOverIconWidth':20,'pressedBackgroundColorDirection':'vertical','pressedIconWidth':20,'pressedIconHeight':20,'paddingRight':5,'pressedBackgroundColorRatios':[0,0.09803921568627451,1],'paddingTop':5,'rollOverIconLineWidth':5,'backgroundColor':['#DDDDDD','#EEEEEE','#FFFFFF'],'borderColor':'#000000'}, this.ImageResource_EE9624A3_FCD8_C11E_41C4_BD10BA9AD5DB, null, null, null, null, false)",
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "rollOverDisplay": false,
 "enabledInCardboard": true,
 "items": [
  {
   "yaw": -84.31,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 50,
   "image": {
    "levels": [
     {
      "url": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_0_HS_40_0.png",
      "width": 118,
      "class": "ImageResourceLevel",
      "height": 118
     }
    ],
    "class": "ImageResource"
   },
   "pitch": -15.85,
   "hfov": 3.46
  }
 ],
 "id": "overlay_EE131CA4_FCC9_C119_41EC_3994B0E8D439",
 "data": {
  "label": "Image"
 },
 "class": "HotspotPanoramaOverlay"
},
{
 "useHandCursor": true,
 "maps": [
  {
   "image": {
    "levels": [
     {
      "url": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_0_HS_41_0_0_map.gif",
      "width": 16,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ],
    "class": "ImageResource"
   },
   "yaw": -107.77,
   "hfov": 3.49,
   "class": "HotspotPanoramaOverlayMap",
   "pitch": -14.1
  }
 ],
 "areas": [
  {
   "click": "this.showPopupPanoramaOverlay(this.popup_E47FDB81_FCCB_471B_41E2_0391083F6A43, {'pressedBackgroundOpacity':0.3,'rollOverBackgroundColor':['#DDDDDD','#EEEEEE','#FFFFFF'],'pressedIconColor':'#888888','rollOverBorderSize':0,'backgroundOpacity':0.3,'iconWidth':20,'borderSize':0,'pressedBackgroundColor':['#DDDDDD','#EEEEEE','#FFFFFF'],'iconHeight':20,'paddingBottom':5,'pressedBorderColor':'#000000','rollOverBackgroundColorDirection':'vertical','backgroundColorDirection':'vertical','iconColor':'#000000','rollOverBackgroundColorRatios':[0,0.09803921568627451,1],'paddingLeft':5,'pressedIconLineWidth':5,'pressedBorderSize':0,'rollOverBorderColor':'#000000','iconLineWidth':5,'rollOverBackgroundOpacity':0.3,'backgroundColorRatios':[0,0.09803921568627451,1],'rollOverIconHeight':20,'rollOverIconColor':'#666666','rollOverIconWidth':20,'pressedBackgroundColorDirection':'vertical','pressedIconWidth':20,'pressedIconHeight':20,'paddingRight':5,'pressedBackgroundColorRatios':[0,0.09803921568627451,1],'paddingTop':5,'rollOverIconLineWidth':5,'backgroundColor':['#DDDDDD','#EEEEEE','#FFFFFF'],'borderColor':'#000000'}, this.ImageResource_E402D520_FCC9_C319_41EC_66828CA39340, null, null, null, null, false)",
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "rollOverDisplay": false,
 "enabledInCardboard": true,
 "items": [
  {
   "yaw": -107.77,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 50,
   "image": {
    "levels": [
     {
      "url": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_0_HS_41_0.png",
      "width": 118,
      "class": "ImageResourceLevel",
      "height": 118
     }
    ],
    "class": "ImageResource"
   },
   "pitch": -14.1,
   "hfov": 3.49
  }
 ],
 "id": "overlay_E9FBAB28_FCC9_4769_41C4_FB9D5216F155",
 "data": {
  "label": "Image"
 },
 "class": "HotspotPanoramaOverlay"
},
{
 "useHandCursor": true,
 "maps": [
  {
   "image": {
    "levels": [
     {
      "url": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_0_HS_42_0_map.gif",
      "width": 41,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ],
    "class": "ImageResource"
   },
   "yaw": -111.6,
   "hfov": 11.77,
   "class": "HotspotPanoramaOverlayMap",
   "pitch": -8.41
  }
 ],
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "rollOverDisplay": false,
 "enabledInCardboard": true,
 "items": [
  {
   "class": "HotspotPanoramaOverlayImage",
   "image": {
    "levels": [
     {
      "url": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_0_HS_42_0.png",
      "width": 393,
      "class": "ImageResourceLevel",
      "height": 153
     }
    ],
    "class": "ImageResource"
   },
   "pitch": -8.41,
   "yaw": -111.6,
   "hfov": 11.77,
   "distance": 50
  }
 ],
 "id": "overlay_E8DFB2D9_FCDF_C12B_41EC_24E5725661A9",
 "data": {
  "label": "Keuangan"
 },
 "class": "HotspotPanoramaOverlay"
},
{
 "useHandCursor": true,
 "maps": [
  {
   "image": {
    "levels": [
     {
      "url": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_0_HS_43_0_map.gif",
      "width": 41,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ],
    "class": "ImageResource"
   },
   "yaw": -62.24,
   "hfov": 11.86,
   "class": "HotspotPanoramaOverlayMap",
   "pitch": -8.3
  }
 ],
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "rollOverDisplay": false,
 "enabledInCardboard": true,
 "items": [
  {
   "class": "HotspotPanoramaOverlayImage",
   "image": {
    "levels": [
     {
      "url": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_0_HS_43_0.png",
      "width": 396,
      "class": "ImageResourceLevel",
      "height": 153
     }
    ],
    "class": "ImageResource"
   },
   "pitch": -8.3,
   "yaw": -62.24,
   "hfov": 11.86,
   "distance": 50
  }
 ],
 "id": "overlay_EE92BEAF_FCD8_C167_41D9_94C517101E2E",
 "data": {
  "label": "Akademik"
 },
 "class": "HotspotPanoramaOverlay"
},
{
 "useHandCursor": true,
 "maps": [
  {
   "image": {
    "levels": [
     {
      "url": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_0_HS_44_0_map.gif",
      "width": 62,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ],
    "class": "ImageResource"
   },
   "yaw": -88.68,
   "hfov": 17.97,
   "class": "HotspotPanoramaOverlayMap",
   "pitch": -9.09
  }
 ],
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "rollOverDisplay": false,
 "enabledInCardboard": true,
 "items": [
  {
   "class": "HotspotPanoramaOverlayImage",
   "image": {
    "levels": [
     {
      "url": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_0_HS_44_0.png",
      "width": 601,
      "class": "ImageResourceLevel",
      "height": 153
     }
    ],
    "class": "ImageResource"
   },
   "pitch": -9.09,
   "yaw": -88.68,
   "hfov": 17.97,
   "distance": 50
  }
 ],
 "id": "overlay_E9C1DCB3_FCDB_C17F_41EF_271B82D38EB3",
 "data": {
  "label": "Kemahasiswaan"
 },
 "class": "HotspotPanoramaOverlay"
},
{
 "useHandCursor": true,
 "maps": [
  {
   "image": {
    "levels": [
     {
      "url": "media/panorama_73259445_795E_1116_41DB_B4DF38EAD57B_0_HS_0_0_0_map.gif",
      "width": 36,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ],
    "class": "ImageResource"
   },
   "yaw": -93.07,
   "hfov": 8.59,
   "class": "HotspotPanoramaOverlayMap",
   "pitch": -7.45
  }
 ],
 "areas": [
  {
   "click": "this.startPanoramaWithCamera(this.panorama_732897FE_795A_1EF2_41D2_232B328B8366, this.camera_E7833680_FCC9_C119_41E2_62412F3993BD); this.mainPlayList.set('selectedIndex', 2)",
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "rollOverDisplay": false,
 "enabledInCardboard": true,
 "items": [
  {
   "class": "HotspotPanoramaOverlayImage",
   "image": "this.AnimatedImageResource_635C7FDA_795E_2F33_41A2_19F200E5D231",
   "pitch": -7.45,
   "yaw": -93.07,
   "hfov": 8.59,
   "distance": 100
  }
 ],
 "id": "overlay_684B771F_797A_7F32_41AA_B1E15F2F4080",
 "data": {
  "label": "Circle Arrow 02b"
 },
 "class": "HotspotPanoramaOverlay"
},
{
 "useHandCursor": true,
 "maps": [
  {
   "image": {
    "levels": [
     {
      "url": "media/panorama_73259445_795E_1116_41DB_B4DF38EAD57B_0_HS_1_0_0_map.gif",
      "width": 36,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ],
    "class": "ImageResource"
   },
   "yaw": 87.61,
   "hfov": 8.45,
   "class": "HotspotPanoramaOverlayMap",
   "pitch": -12.94
  }
 ],
 "areas": [
  {
   "click": "this.startPanoramaWithCamera(this.panorama_732C4028_795E_111F_41D2_D52E4FD149C5, this.camera_E79F6668_FCC9_C1E9_41D2_D8FFED0F98F0); this.mainPlayList.set('selectedIndex', 4)",
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "rollOverDisplay": false,
 "enabledInCardboard": true,
 "items": [
  {
   "class": "HotspotPanoramaOverlayImage",
   "image": "this.AnimatedImageResource_635C1FDA_795E_2F33_41DC_CFBE2751C14C",
   "pitch": -12.94,
   "yaw": 87.61,
   "hfov": 8.45,
   "distance": 100
  }
 ],
 "id": "overlay_6B475171_797A_130E_41D9_189DA81B6886",
 "data": {
  "label": "Circle Arrow 02b"
 },
 "class": "HotspotPanoramaOverlay"
},
{
 "useHandCursor": true,
 "maps": [
  {
   "image": {
    "levels": [
     {
      "url": "media/panorama_73259445_795E_1116_41DB_B4DF38EAD57B_0_HS_2_0_0_map.gif",
      "width": 27,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ],
    "class": "ImageResource"
   },
   "yaw": 29.45,
   "hfov": 7.87,
   "class": "HotspotPanoramaOverlayMap",
   "pitch": -2.49
  }
 ],
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "toolTip": "Mushola Ulul Albab FKIP UNILA",
   "mapColor": "#FF0000"
  }
 ],
 "rollOverDisplay": false,
 "enabledInCardboard": true,
 "items": [
  {
   "yaw": 29.45,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 50,
   "image": {
    "levels": [
     {
      "url": "media/panorama_73259445_795E_1116_41DB_B4DF38EAD57B_0_HS_2_0.png",
      "width": 260,
      "class": "ImageResourceLevel",
      "height": 154
     }
    ],
    "class": "ImageResource"
   },
   "pitch": -2.49,
   "hfov": 7.87
  }
 ],
 "id": "overlay_931E63E2_8641_A958_41DE_4882C8D7462C",
 "data": {
  "label": "Image"
 },
 "class": "HotspotPanoramaOverlay"
},
{
 "useHandCursor": true,
 "maps": [
  {
   "image": {
    "levels": [
     {
      "url": "media/panorama_76DBDE64_7966_1116_41DE_3E095CADAC22_1_HS_0_0_0_map.gif",
      "width": 36,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ],
    "class": "ImageResource"
   },
   "yaw": 23.98,
   "hfov": 7.19,
   "class": "HotspotPanoramaOverlayMap",
   "pitch": -5.8
  }
 ],
 "areas": [
  {
   "click": "this.startPanoramaWithCamera(this.panorama_730DE196_795A_3333_41DD_463039028651, this.camera_E40CD53D_FCC9_C36B_41DA_E29AA69D66B6); this.mainPlayList.set('selectedIndex', 0)",
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "rollOverDisplay": false,
 "enabledInCardboard": true,
 "items": [
  {
   "class": "HotspotPanoramaOverlayImage",
   "image": "this.AnimatedImageResource_6B5B0806_797E_3113_41CD_D9A516E15044",
   "pitch": -5.8,
   "yaw": 23.98,
   "hfov": 7.19,
   "distance": 100
  }
 ],
 "id": "overlay_69895925_7966_7316_41D9_9483552DC1C3",
 "data": {
  "label": "Circle Arrow 02b"
 },
 "class": "HotspotPanoramaOverlay"
},
{
 "useHandCursor": true,
 "maps": [
  {
   "image": {
    "levels": [
     {
      "url": "media/panorama_76DBDE64_7966_1116_41DE_3E095CADAC22_0_HS_1_0_0_map.gif",
      "width": 36,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ],
    "class": "ImageResource"
   },
   "yaw": -147.24,
   "hfov": 6.56,
   "class": "HotspotPanoramaOverlayMap",
   "pitch": -8.94
  }
 ],
 "areas": [
  {
   "click": "this.startPanoramaWithCamera(this.panorama_732897FE_795A_1EF2_41D2_232B328B8366, this.camera_E409E553_FCC9_C33E_41E3_BA576F1391BE); this.mainPlayList.set('selectedIndex', 2)",
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "rollOverDisplay": false,
 "enabledInCardboard": true,
 "items": [
  {
   "class": "HotspotPanoramaOverlayImage",
   "image": "this.AnimatedImageResource_689AAD3B_799B_88D2_41C7_E62A0C715A11",
   "pitch": -8.94,
   "yaw": -147.24,
   "hfov": 6.56,
   "distance": 100
  }
 ],
 "id": "overlay_699EA298_7966_313F_41C7_796941606DFB",
 "data": {
  "label": "Circle Arrow 02b"
 },
 "class": "HotspotPanoramaOverlay"
},
{
 "useHandCursor": true,
 "maps": [
  {
   "image": {
    "levels": [
     {
      "url": "media/panorama_7334C51E_795E_1332_41D3_A11F441094B5_0_HS_0_0_0_map.gif",
      "width": 36,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ],
    "class": "ImageResource"
   },
   "yaw": 6.64,
   "hfov": 8.64,
   "class": "HotspotPanoramaOverlayMap",
   "pitch": -4.04
  }
 ],
 "areas": [
  {
   "click": "this.startPanoramaWithCamera(this.panorama_7337AB58_795E_173E_41D0_979CD2C06DC4, this.camera_E7C265F7_FCC9_C2E7_41DB_B67C0CB7E642); this.mainPlayList.set('selectedIndex', 8)",
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "rollOverDisplay": false,
 "enabledInCardboard": true,
 "items": [
  {
   "class": "HotspotPanoramaOverlayImage",
   "image": "this.AnimatedImageResource_635F3FDE_795E_2F33_41D7_5E8DBEFB51E5",
   "pitch": -4.04,
   "yaw": 6.64,
   "hfov": 8.64,
   "distance": 100
  }
 ],
 "id": "overlay_682F5C78_7966_11FE_41CD_6C1B53783312",
 "data": {
  "label": "Circle Arrow 02b"
 },
 "class": "HotspotPanoramaOverlay"
},
{
 "useHandCursor": true,
 "maps": [
  {
   "image": {
    "levels": [
     {
      "url": "media/panorama_7334C51E_795E_1332_41D3_A11F441094B5_0_HS_1_0_0_map.gif",
      "width": 36,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ],
    "class": "ImageResource"
   },
   "yaw": -173.47,
   "hfov": 8.2,
   "class": "HotspotPanoramaOverlayMap",
   "pitch": -18.91
  }
 ],
 "areas": [
  {
   "click": "this.mainPlayList.set('selectedIndex', 10)",
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "rollOverDisplay": false,
 "enabledInCardboard": true,
 "items": [
  {
   "class": "HotspotPanoramaOverlayImage",
   "image": "this.AnimatedImageResource_635FEFDE_795E_2F33_41B7_DDF2FBD1D1FD",
   "pitch": -18.91,
   "yaw": -173.47,
   "hfov": 8.2,
   "distance": 100
  }
 ],
 "id": "overlay_6B7F6870_7966_11F0_41C8_0219E9813E08",
 "data": {
  "label": "Circle Arrow 02b"
 },
 "class": "HotspotPanoramaOverlay"
},
{
 "useHandCursor": true,
 "map": {
  "width": 250,
  "x": 7018.31,
  "height": 270,
  "offsetX": 0,
  "image": {
   "levels": [
    {
     "url": "media/map_81A7C7EC_8C9A_762A_41DA_60D98A2DDD74_HS_0_map.gif",
     "width": 16,
     "class": "ImageResourceLevel",
     "height": 17
    }
   ],
   "class": "ImageResource"
  },
  "offsetY": 0,
  "class": "HotspotMapOverlayMap",
  "y": 6020.39
 },
 "image": {
  "x": 7018.31,
  "y": 6020.39,
  "class": "HotspotMapOverlayImage",
  "width": 250,
  "image": {
   "levels": [
    {
     "url": "media/map_81A7C7EC_8C9A_762A_41DA_60D98A2DDD74_HS_0.png",
     "width": 71,
     "class": "ImageResourceLevel",
     "height": 77
    }
   ],
   "class": "ImageResource"
  },
  "height": 270
 },
 "areas": [
  {
   "click": "this.mainPlayList.set('selectedIndex', 0)",
   "class": "HotspotMapOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "rollOverDisplay": false,
 "id": "overlay_9DD49349_905D_2289_41C2_711505566A19",
 "data": {
  "label": "Image"
 },
 "class": "AreaHotspotMapOverlay"
},
{
 "useHandCursor": true,
 "map": {
  "width": 250,
  "x": 7014.35,
  "height": 270,
  "offsetX": 0,
  "image": {
   "levels": [
    {
     "url": "media/map_81A7C7EC_8C9A_762A_41DA_60D98A2DDD74_HS_1_map.gif",
     "width": 16,
     "class": "ImageResourceLevel",
     "height": 17
    }
   ],
   "class": "ImageResource"
  },
  "offsetY": 0,
  "class": "HotspotMapOverlayMap",
  "y": 5706.13
 },
 "image": {
  "x": 7014.35,
  "y": 5706.13,
  "class": "HotspotMapOverlayImage",
  "width": 250,
  "image": {
   "levels": [
    {
     "url": "media/map_81A7C7EC_8C9A_762A_41DA_60D98A2DDD74_HS_1.png",
     "width": 71,
     "class": "ImageResourceLevel",
     "height": 77
    }
   ],
   "class": "ImageResource"
  },
  "height": 270
 },
 "areas": [
  {
   "click": "this.mainPlayList.set('selectedIndex', 1)",
   "class": "HotspotMapOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "rollOverDisplay": false,
 "id": "overlay_9D32586D_905F_2E89_41DF_AB48C1123197",
 "data": {
  "label": "Image"
 },
 "class": "AreaHotspotMapOverlay"
},
{
 "useHandCursor": true,
 "map": {
  "width": 250,
  "x": 7014.35,
  "height": 270,
  "offsetX": 0,
  "image": {
   "levels": [
    {
     "url": "media/map_81A7C7EC_8C9A_762A_41DA_60D98A2DDD74_HS_2_map.gif",
     "width": 16,
     "class": "ImageResourceLevel",
     "height": 17
    }
   ],
   "class": "ImageResource"
  },
  "offsetY": 0,
  "class": "HotspotMapOverlayMap",
  "y": 4942.94
 },
 "image": {
  "x": 7014.35,
  "y": 4942.94,
  "class": "HotspotMapOverlayImage",
  "width": 250,
  "image": {
   "levels": [
    {
     "url": "media/map_81A7C7EC_8C9A_762A_41DA_60D98A2DDD74_HS_2.png",
     "width": 71,
     "class": "ImageResourceLevel",
     "height": 77
    }
   ],
   "class": "ImageResource"
  },
  "height": 270
 },
 "areas": [
  {
   "click": "this.mainPlayList.set('selectedIndex', 2)",
   "class": "HotspotMapOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "rollOverDisplay": false,
 "id": "overlay_9C80726A_905F_E28B_41DC_5A2758A06CD3",
 "data": {
  "label": "Image"
 },
 "class": "AreaHotspotMapOverlay"
},
{
 "useHandCursor": true,
 "map": {
  "width": 250,
  "x": 7006.43,
  "height": 270,
  "offsetX": 0,
  "image": {
   "levels": [
    {
     "url": "media/map_81A7C7EC_8C9A_762A_41DA_60D98A2DDD74_HS_3_map.gif",
     "width": 16,
     "class": "ImageResourceLevel",
     "height": 17
    }
   ],
   "class": "ImageResource"
  },
  "offsetY": 0,
  "class": "HotspotMapOverlayMap",
  "y": 3841.72
 },
 "image": {
  "x": 7006.43,
  "y": 3841.72,
  "class": "HotspotMapOverlayImage",
  "width": 250,
  "image": {
   "levels": [
    {
     "url": "media/map_81A7C7EC_8C9A_762A_41DA_60D98A2DDD74_HS_3.png",
     "width": 71,
     "class": "ImageResourceLevel",
     "height": 77
    }
   ],
   "class": "ImageResource"
  },
  "height": 270
 },
 "areas": [
  {
   "click": "this.mainPlayList.set('selectedIndex', 3)",
   "class": "HotspotMapOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "rollOverDisplay": false,
 "id": "overlay_9C80BE04_905C_E27F_41D8_164DCCD8B329",
 "data": {
  "label": "Image"
 },
 "class": "AreaHotspotMapOverlay"
},
{
 "useHandCursor": true,
 "map": {
  "width": 260,
  "x": 7027.56,
  "height": 270,
  "offsetX": 0,
  "image": {
   "levels": [
    {
     "url": "media/map_81A7C7EC_8C9A_762A_41DA_60D98A2DDD74_HS_4_map.gif",
     "width": 16,
     "class": "ImageResourceLevel",
     "height": 16
    }
   ],
   "class": "ImageResource"
  },
  "offsetY": 0,
  "class": "HotspotMapOverlayMap",
  "y": 3264.7
 },
 "image": {
  "x": 7027.56,
  "y": 3264.7,
  "class": "HotspotMapOverlayImage",
  "width": 260,
  "image": {
   "levels": [
    {
     "url": "media/map_81A7C7EC_8C9A_762A_41DA_60D98A2DDD74_HS_4.png",
     "width": 74,
     "class": "ImageResourceLevel",
     "height": 77
    }
   ],
   "class": "ImageResource"
  },
  "height": 270
 },
 "areas": [
  {
   "click": "this.mainPlayList.set('selectedIndex', 4)",
   "class": "HotspotMapOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "rollOverDisplay": false,
 "id": "overlay_9D45A425_905D_26B9_41CA_1AA215B32AC1",
 "data": {
  "label": "Image"
 },
 "class": "AreaHotspotMapOverlay"
},
{
 "useHandCursor": true,
 "map": {
  "width": 250,
  "x": 7057.27,
  "height": 270,
  "offsetX": 0,
  "image": {
   "levels": [
    {
     "url": "media/map_81A7C7EC_8C9A_762A_41DA_60D98A2DDD74_HS_5_map.gif",
     "width": 16,
     "class": "ImageResourceLevel",
     "height": 17
    }
   ],
   "class": "ImageResource"
  },
  "offsetY": 0,
  "class": "HotspotMapOverlayMap",
  "y": 2858.68
 },
 "image": {
  "x": 7057.27,
  "y": 2858.68,
  "class": "HotspotMapOverlayImage",
  "width": 250,
  "image": {
   "levels": [
    {
     "url": "media/map_81A7C7EC_8C9A_762A_41DA_60D98A2DDD74_HS_5.png",
     "width": 71,
     "class": "ImageResourceLevel",
     "height": 77
    }
   ],
   "class": "ImageResource"
  },
  "height": 270
 },
 "areas": [
  {
   "click": "this.mainPlayList.set('selectedIndex', 5)",
   "class": "HotspotMapOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "rollOverDisplay": false,
 "id": "overlay_9CB727E7_905C_E1B9_41CB_46A0C0B86BE6",
 "data": {
  "label": "Image"
 },
 "class": "AreaHotspotMapOverlay"
},
{
 "useHandCursor": true,
 "map": {
  "width": 250,
  "x": 6540.3,
  "height": 270,
  "offsetX": 0,
  "image": {
   "levels": [
    {
     "url": "media/map_81A7C7EC_8C9A_762A_41DA_60D98A2DDD74_HS_6_map.gif",
     "width": 16,
     "class": "ImageResourceLevel",
     "height": 17
    }
   ],
   "class": "ImageResource"
  },
  "offsetY": 0,
  "class": "HotspotMapOverlayMap",
  "y": 2821.05
 },
 "image": {
  "x": 6540.3,
  "y": 2821.05,
  "class": "HotspotMapOverlayImage",
  "width": 250,
  "image": {
   "levels": [
    {
     "url": "media/map_81A7C7EC_8C9A_762A_41DA_60D98A2DDD74_HS_6.png",
     "width": 71,
     "class": "ImageResourceLevel",
     "height": 77
    }
   ],
   "class": "ImageResource"
  },
  "height": 270
 },
 "areas": [
  {
   "click": "this.mainPlayList.set('selectedIndex', 6)",
   "class": "HotspotMapOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "rollOverDisplay": false,
 "id": "overlay_9D77C761_905B_22B8_41BB_FCBA9A8D5A51",
 "data": {
  "label": "Image"
 },
 "class": "AreaHotspotMapOverlay"
},
{
 "useHandCursor": true,
 "map": {
  "width": 250,
  "x": 5746.04,
  "height": 270,
  "offsetX": 0,
  "image": {
   "levels": [
    {
     "url": "media/map_81A7C7EC_8C9A_762A_41DA_60D98A2DDD74_HS_7_map.gif",
     "width": 16,
     "class": "ImageResourceLevel",
     "height": 17
    }
   ],
   "class": "ImageResource"
  },
  "offsetY": 0,
  "class": "HotspotMapOverlayMap",
  "y": 2826.99
 },
 "image": {
  "x": 5746.04,
  "y": 2826.99,
  "class": "HotspotMapOverlayImage",
  "width": 250,
  "image": {
   "levels": [
    {
     "url": "media/map_81A7C7EC_8C9A_762A_41DA_60D98A2DDD74_HS_7.png",
     "width": 71,
     "class": "ImageResourceLevel",
     "height": 77
    }
   ],
   "class": "ImageResource"
  },
  "height": 270
 },
 "areas": [
  {
   "click": "this.mainPlayList.set('selectedIndex', 7)",
   "class": "HotspotMapOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "rollOverDisplay": false,
 "id": "overlay_9D502A1F_9064_E289_41E0_FF5E12F0B8F0",
 "data": {
  "label": "Image"
 },
 "class": "AreaHotspotMapOverlay"
},
{
 "useHandCursor": true,
 "map": {
  "width": 250,
  "x": 5029.02,
  "height": 270,
  "offsetX": 0,
  "image": {
   "levels": [
    {
     "url": "media/map_81A7C7EC_8C9A_762A_41DA_60D98A2DDD74_HS_9_map.gif",
     "width": 16,
     "class": "ImageResourceLevel",
     "height": 17
    }
   ],
   "class": "ImageResource"
  },
  "offsetY": 0,
  "class": "HotspotMapOverlayMap",
  "y": 2601.86
 },
 "image": {
  "x": 5029.02,
  "y": 2601.86,
  "class": "HotspotMapOverlayImage",
  "width": 250,
  "image": {
   "levels": [
    {
     "url": "media/map_81A7C7EC_8C9A_762A_41DA_60D98A2DDD74_HS_9.png",
     "width": 71,
     "class": "ImageResourceLevel",
     "height": 77
    }
   ],
   "class": "ImageResource"
  },
  "height": 270
 },
 "areas": [
  {
   "click": "this.mainPlayList.set('selectedIndex', 10)",
   "class": "HotspotMapOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "rollOverDisplay": false,
 "id": "overlay_9D469102_9065_7E7B_41C0_A1FBB5AE6A1D",
 "data": {
  "label": "Image"
 },
 "class": "AreaHotspotMapOverlay"
},
{
 "useHandCursor": true,
 "map": {
  "width": 568.24,
  "x": 7296.27,
  "height": 602.1,
  "offsetX": 0,
  "image": {
   "levels": [
    {
     "url": "media/map_81A7C7EC_8C9A_762A_41DA_60D98A2DDD74_HS_10_map.gif",
     "width": 16,
     "class": "ImageResourceLevel",
     "height": 16
    }
   ],
   "class": "ImageResource"
  },
  "offsetY": 0,
  "class": "HotspotMapOverlayMap",
  "y": 5510.05
 },
 "image": {
  "x": 7296.27,
  "y": 5510.05,
  "class": "HotspotMapOverlayImage",
  "width": 568.24,
  "image": {
   "levels": [
    {
     "url": "media/map_81A7C7EC_8C9A_762A_41DA_60D98A2DDD74_HS_10.png",
     "width": 162,
     "class": "ImageResourceLevel",
     "height": 171
    }
   ],
   "class": "ImageResource"
  },
  "height": 602.1
 },
 "areas": [
  {
   "class": "HotspotMapOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "rollOverDisplay": false,
 "id": "overlay_F012EAF5_FCB9_46FB_41E1_1E3EA4B859BD",
 "data": {
  "label": "Image"
 },
 "class": "AreaHotspotMapOverlay"
},
{
 "useHandCursor": true,
 "map": {
  "width": 568.24,
  "x": 2988.23,
  "height": 602.1,
  "offsetX": 0,
  "image": {
   "levels": [
    {
     "url": "media/map_81A7C7EC_8C9A_762A_41DA_60D98A2DDD74_HS_11_map.gif",
     "width": 16,
     "class": "ImageResourceLevel",
     "height": 16
    }
   ],
   "class": "ImageResource"
  },
  "offsetY": 0,
  "class": "HotspotMapOverlayMap",
  "y": 4701.3
 },
 "image": {
  "x": 2988.23,
  "y": 4701.3,
  "class": "HotspotMapOverlayImage",
  "width": 568.24,
  "image": {
   "levels": [
    {
     "url": "media/map_81A7C7EC_8C9A_762A_41DA_60D98A2DDD74_HS_11.png",
     "width": 162,
     "class": "ImageResourceLevel",
     "height": 171
    }
   ],
   "class": "ImageResource"
  },
  "height": 602.1
 },
 "areas": [
  {
   "class": "HotspotMapOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "rollOverDisplay": false,
 "id": "overlay_F04CA3DA_FCB8_C729_41EA_63130033B094",
 "data": {
  "label": "Image"
 },
 "class": "AreaHotspotMapOverlay"
},
{
 "useHandCursor": true,
 "map": {
  "width": 520.12,
  "x": 9470.43,
  "height": 456.71,
  "offsetX": 0,
  "image": {
   "levels": [
    {
     "url": "media/map_81A7C7EC_8C9A_762A_41DA_60D98A2DDD74_HS_12_map.gif",
     "width": 18,
     "class": "ImageResourceLevel",
     "height": 16
    }
   ],
   "class": "ImageResource"
  },
  "offsetY": 0,
  "class": "HotspotMapOverlayMap",
  "y": 1143.47
 },
 "image": {
  "x": 9470.43,
  "y": 1143.47,
  "class": "HotspotMapOverlayImage",
  "width": 520.12,
  "image": {
   "levels": [
    {
     "url": "media/map_81A7C7EC_8C9A_762A_41DA_60D98A2DDD74_HS_12.png",
     "width": 148,
     "class": "ImageResourceLevel",
     "height": 130
    }
   ],
   "class": "ImageResource"
  },
  "height": 456.71
 },
 "areas": [
  {
   "class": "HotspotMapOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "rollOverDisplay": false,
 "id": "overlay_ED81546A_FCBB_41E9_41DF_9CFB84F7FE23",
 "data": {
  "label": "Image"
 },
 "class": "AreaHotspotMapOverlay"
},
{
 "useHandCursor": true,
 "maps": [
  {
   "image": {
    "levels": [
     {
      "url": "media/panorama_732C4028_795E_111F_41D2_D52E4FD149C5_0_HS_0_0_0_map.gif",
      "width": 36,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ],
    "class": "ImageResource"
   },
   "yaw": -90.51,
   "hfov": 8.4,
   "class": "HotspotPanoramaOverlayMap",
   "pitch": -14.17
  }
 ],
 "areas": [
  {
   "click": "this.startPanoramaWithCamera(this.panorama_732C3B40_795E_770E_41CC_1473FC0A1A20, this.camera_E714574E_FCC9_CF29_41DA_D2E05820FD08); this.mainPlayList.set('selectedIndex', 5)",
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "rollOverDisplay": false,
 "enabledInCardboard": true,
 "items": [
  {
   "class": "HotspotPanoramaOverlayImage",
   "image": "this.AnimatedImageResource_635CCFDA_795E_2F33_41A5_C98D48ADF341",
   "pitch": -14.17,
   "yaw": -90.51,
   "hfov": 8.4,
   "distance": 100
  }
 ],
 "id": "overlay_685CECFA_797A_12F3_41CA_284AB39877D8",
 "data": {
  "label": "Circle Arrow 02b"
 },
 "class": "HotspotPanoramaOverlay"
},
{
 "useHandCursor": true,
 "maps": [
  {
   "image": {
    "levels": [
     {
      "url": "media/panorama_732C4028_795E_111F_41D2_D52E4FD149C5_0_HS_1_0_0_map.gif",
      "width": 36,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ],
    "class": "ImageResource"
   },
   "yaw": 109.76,
   "hfov": 8.55,
   "class": "HotspotPanoramaOverlayMap",
   "pitch": -9.47
  }
 ],
 "areas": [
  {
   "click": "this.startPanoramaWithCamera(this.panorama_73259445_795E_1116_41DB_B4DF38EAD57B, this.camera_E7637737_FCC9_CF67_41B5_AB19ABA239DC); this.mainPlayList.set('selectedIndex', 3)",
   "class": "HotspotPanoramaOverlayArea",
   "mapColor": "#FF0000"
  }
 ],
 "rollOverDisplay": false,
 "enabledInCardboard": true,
 "items": [
  {
   "class": "HotspotPanoramaOverlayImage",
   "image": "this.AnimatedImageResource_635CFFDA_795E_2F30_41DA_FB816E8C6E40",
   "pitch": -9.47,
   "yaw": 109.76,
   "hfov": 8.55,
   "distance": 100
  }
 ],
 "id": "overlay_6B19834E_797A_3712_41C2_6C2619E66D7D",
 "data": {
  "label": "Circle Arrow 02b"
 },
 "class": "HotspotPanoramaOverlay"
},
{
 "useHandCursor": true,
 "maps": [
  {
   "image": {
    "levels": [
     {
      "url": "media/panorama_732C4028_795E_111F_41D2_D52E4FD149C5_0_HS_2_0_0_map.gif",
      "width": 27,
      "class": "ImageResourceLevel",
      "height": 16
     }
    ],
    "class": "ImageResource"
   },
   "yaw": 158.68,
   "hfov": 7.87,
   "class": "HotspotPanoramaOverlayMap",
   "pitch": 1.11
  }
 ],
 "areas": [
  {
   "class": "HotspotPanoramaOverlayArea",
   "toolTip": "Mushola Ulul Albab FKIP UNILA",
   "mapColor": "#FF0000"
  }
 ],
 "rollOverDisplay": false,
 "enabledInCardboard": true,
 "items": [
  {
   "yaw": 158.68,
   "class": "HotspotPanoramaOverlayImage",
   "distance": 50,
   "image": {
    "levels": [
     {
      "url": "media/panorama_732C4028_795E_111F_41D2_D52E4FD149C5_0_HS_2_0.png",
      "width": 260,
      "class": "ImageResourceLevel",
      "height": 154
     }
    ],
    "class": "ImageResource"
   },
   "pitch": 1.11,
   "hfov": 7.87
  }
 ],
 "id": "overlay_9303F95E_8642_F968_41D4_144496208BD4",
 "data": {
  "label": "Image"
 },
 "class": "HotspotPanoramaOverlay"
},
{
 "horizontalAlign": "center",
 "scrollBarOpacity": 0.5,
 "id": "Container_995D095F_88CD_80C1_417B_8E79784ADDC5",
 "backgroundOpacity": 0,
 "width": 110,
 "scrollBarVisible": "rollOver",
 "right": "0%",
 "scrollBarMargin": 2,
 "borderRadius": 0,
 "paddingLeft": 0,
 "overflow": "visible",
 "minHeight": 1,
 "propagateClick": true,
 "top": "0%",
 "verticalAlign": "middle",
 "paddingRight": 0,
 "scrollBarWidth": 10,
 "height": 110,
 "minWidth": 1,
 "layout": "horizontal",
 "class": "Container",
 "paddingTop": 0,
 "paddingBottom": 0,
 "gap": 10,
 "borderSize": 0,
 "contentOpaque": false,
 "scrollBarColor": "#000000",
 "data": {
  "name": "button menu sup"
 },
 "shadow": false
},
{
 "horizontalAlign": "center",
 "scrollBarOpacity": 0.5,
 "id": "Container_995D295F_88CD_80C1_41D5_A962D030C944",
 "backgroundOpacity": 0,
 "children": [
  "this.Image_F67FA20C_FA2F_E646_41EF_1DF0E5251CDD",
  "this.IconButton_995DD95F_88CD_80C1_41BD_4F7B73F1B09D",
  "this.IconButton_995DC95F_88CD_80C1_41CE_FCF394C7ED30",
  "this.IconButton_995DF95F_88CD_80C1_41BA_9B28D2BDED48",
  "this.IconButton_995DE95F_88CD_80C1_41D2_8B3FD074CB70",
  "this.IconButton_995D995F_88CD_80C1_41D2_FA2933E02AEA"
 ],
 "scrollBarVisible": "rollOver",
 "right": "0%",
 "width": "91.308%",
 "scrollBarMargin": 2,
 "borderRadius": 0,
 "paddingLeft": 0,
 "overflow": "scroll",
 "minHeight": 1,
 "propagateClick": true,
 "paddingRight": 0,
 "bottom": "0%",
 "height": "98.343%",
 "verticalAlign": "top",
 "minWidth": 1,
 "layout": "vertical",
 "scrollBarWidth": 10,
 "class": "Container",
 "paddingTop": 0,
 "paddingBottom": 0,
 "gap": 3,
 "borderSize": 0,
 "contentOpaque": false,
 "scrollBarColor": "#000000",
 "data": {
  "name": "-button set"
 },
 "shadow": false
},
{
 "colCount": 4,
 "frameCount": 24,
 "frameDuration": 41,
 "levels": [
  {
   "url": "media/panorama_732897FE_795A_1EF2_41D2_232B328B8366_0_HS_0_0.png",
   "width": 1080,
   "class": "ImageResourceLevel",
   "height": 720
  }
 ],
 "id": "AnimatedImageResource_635DAFD9_795E_2F3E_41D6_CA74B5B0B269",
 "rowCount": 6,
 "class": "AnimatedImageResource"
},
{
 "colCount": 4,
 "frameCount": 24,
 "frameDuration": 41,
 "levels": [
  {
   "url": "media/panorama_732897FE_795A_1EF2_41D2_232B328B8366_0_HS_1_0.png",
   "width": 1080,
   "class": "ImageResourceLevel",
   "height": 720
  }
 ],
 "id": "AnimatedImageResource_635C5FDA_795E_2F33_41D7_4B6062A03CFE",
 "rowCount": 6,
 "class": "AnimatedImageResource"
},
{
 "colCount": 4,
 "frameCount": 24,
 "frameDuration": 41,
 "levels": [
  {
   "url": "media/panorama_732C3B40_795E_770E_41CC_1473FC0A1A20_0_HS_0_0.png",
   "width": 1080,
   "class": "ImageResourceLevel",
   "height": 720
  }
 ],
 "id": "AnimatedImageResource_689B0D3C_799B_88D7_41DC_BB30D4A29647",
 "rowCount": 6,
 "class": "AnimatedImageResource"
},
{
 "colCount": 4,
 "frameCount": 24,
 "frameDuration": 41,
 "levels": [
  {
   "url": "media/panorama_732C3B40_795E_770E_41CC_1473FC0A1A20_0_HS_1_0.png",
   "width": 1080,
   "class": "ImageResourceLevel",
   "height": 720
  }
 ],
 "id": "AnimatedImageResource_635CBFDC_795E_2F36_41CC_CDE612ED63E9",
 "rowCount": 6,
 "class": "AnimatedImageResource"
},
{
 "colCount": 4,
 "frameCount": 24,
 "frameDuration": 41,
 "levels": [
  {
   "url": "media/panorama_732A663F_795A_1172_41DA_08FB976B5F29_0_HS_0_0.png",
   "width": 1080,
   "class": "ImageResourceLevel",
   "height": 720
  }
 ],
 "id": "AnimatedImageResource_96EA44CE_8644_A4F2_41CF_9897DDF02702",
 "rowCount": 6,
 "class": "AnimatedImageResource"
},
{
 "colCount": 4,
 "frameCount": 24,
 "frameDuration": 41,
 "levels": [
  {
   "url": "media/panorama_733590C3_795E_F112_41B8_CB3EED805644_0_HS_0_0.png",
   "width": 1080,
   "class": "ImageResourceLevel",
   "height": 720
  }
 ],
 "id": "AnimatedImageResource_635CAFDD_795E_2F36_41D2_BEB0E88516D2",
 "rowCount": 6,
 "class": "AnimatedImageResource"
},
{
 "colCount": 4,
 "frameCount": 24,
 "frameDuration": 41,
 "levels": [
  {
   "url": "media/panorama_733590C3_795E_F112_41B8_CB3EED805644_0_HS_1_0.png",
   "width": 1080,
   "class": "ImageResourceLevel",
   "height": 720
  }
 ],
 "id": "AnimatedImageResource_635F5FDD_795E_2F36_41D9_85312EC9FD0C",
 "rowCount": 6,
 "class": "AnimatedImageResource"
},
{
 "colCount": 4,
 "frameCount": 24,
 "frameDuration": 41,
 "levels": [
  {
   "url": "media/panorama_730DE196_795A_3333_41DD_463039028651_1_HS_0_0.png",
   "width": 1080,
   "class": "ImageResourceLevel",
   "height": 720
  }
 ],
 "id": "AnimatedImageResource_6B5BA805_797E_3116_41D9_336B1C51E842",
 "rowCount": 6,
 "class": "AnimatedImageResource"
},
{
 "colCount": 4,
 "frameCount": 24,
 "frameDuration": 41,
 "levels": [
  {
   "url": "media/panorama_730DE196_795A_3333_41DD_463039028651_0_HS_1_0.png",
   "width": 1200,
   "class": "ImageResourceLevel",
   "height": 1800
  }
 ],
 "id": "AnimatedImageResource_95B43A32_85C2_FB38_41D3_17D705E462BC",
 "rowCount": 6,
 "class": "AnimatedImageResource"
},
{
 "colCount": 4,
 "frameCount": 24,
 "frameDuration": 41,
 "levels": [
  {
   "url": "media/panorama_730DE196_795A_3333_41DD_463039028651_0_HS_2_0.png",
   "width": 1200,
   "class": "ImageResourceLevel",
   "height": 1800
  }
 ],
 "id": "AnimatedImageResource_95B44A32_85C2_FB38_41CA_DB14B6C92A82",
 "rowCount": 6,
 "class": "AnimatedImageResource"
},
{
 "colCount": 4,
 "frameCount": 24,
 "frameDuration": 41,
 "levels": [
  {
   "url": "media/panorama_7337AB58_795E_173E_41D0_979CD2C06DC4_0_HS_0_0.png",
   "width": 1080,
   "class": "ImageResourceLevel",
   "height": 720
  }
 ],
 "id": "AnimatedImageResource_635F7FDE_795E_2F33_41D6_06554C7A1867",
 "rowCount": 6,
 "class": "AnimatedImageResource"
},
{
 "colCount": 4,
 "frameCount": 24,
 "frameDuration": 41,
 "levels": [
  {
   "url": "media/panorama_7337AB58_795E_173E_41D0_979CD2C06DC4_0_HS_1_0.png",
   "width": 1080,
   "class": "ImageResourceLevel",
   "height": 720
  }
 ],
 "id": "AnimatedImageResource_635F1FDE_795E_2F33_41DA_78B8C5DC5152",
 "rowCount": 6,
 "class": "AnimatedImageResource"
},
{
 "colCount": 4,
 "frameCount": 24,
 "frameDuration": 41,
 "levels": [
  {
   "url": "media/panorama_733B1881_795A_310E_41D0_71EE0B4E7C7D_0_HS_0_0.png",
   "width": 1080,
   "class": "ImageResourceLevel",
   "height": 720
  }
 ],
 "id": "AnimatedImageResource_96EA04CE_8644_A4F2_416B_3597C1DFEFAA",
 "rowCount": 6,
 "class": "AnimatedImageResource"
},
{
 "colCount": 4,
 "frameCount": 24,
 "frameDuration": 41,
 "levels": [
  {
   "url": "media/panorama_7329E6F5_795E_3EF6_41D8_241E9964F41D_0_HS_0_0.png",
   "width": 1080,
   "class": "ImageResourceLevel",
   "height": 720
  }
 ],
 "id": "AnimatedImageResource_635F7FDC_795E_2F36_41B6_4A40B48B0C41",
 "rowCount": 6,
 "class": "AnimatedImageResource"
},
{
 "colCount": 4,
 "frameCount": 24,
 "frameDuration": 41,
 "levels": [
  {
   "url": "media/panorama_7329E6F5_795E_3EF6_41D8_241E9964F41D_0_HS_1_0.png",
   "width": 1080,
   "class": "ImageResourceLevel",
   "height": 720
  }
 ],
 "id": "AnimatedImageResource_635C8FDD_795E_2F36_41B7_98CF95CFDBC5",
 "rowCount": 6,
 "class": "AnimatedImageResource"
},
{
 "colCount": 4,
 "frameCount": 24,
 "frameDuration": 41,
 "levels": [
  {
   "url": "media/panorama_73C3C913_795A_1332_418B_6DB82AA86B9A_0_HS_0_0.png",
   "width": 1080,
   "class": "ImageResourceLevel",
   "height": 720
  }
 ],
 "id": "AnimatedImageResource_635F8FE0_795E_2F0E_41C9_927FC25F3E30",
 "rowCount": 6,
 "class": "AnimatedImageResource"
},
{
 "colCount": 4,
 "frameCount": 24,
 "frameDuration": 41,
 "levels": [
  {
   "url": "media/panorama_73259445_795E_1116_41DB_B4DF38EAD57B_0_HS_0_0.png",
   "width": 1080,
   "class": "ImageResourceLevel",
   "height": 720
  }
 ],
 "id": "AnimatedImageResource_635C7FDA_795E_2F33_41A2_19F200E5D231",
 "rowCount": 6,
 "class": "AnimatedImageResource"
},
{
 "colCount": 4,
 "frameCount": 24,
 "frameDuration": 41,
 "levels": [
  {
   "url": "media/panorama_73259445_795E_1116_41DB_B4DF38EAD57B_0_HS_1_0.png",
   "width": 1080,
   "class": "ImageResourceLevel",
   "height": 720
  }
 ],
 "id": "AnimatedImageResource_635C1FDA_795E_2F33_41DC_CFBE2751C14C",
 "rowCount": 6,
 "class": "AnimatedImageResource"
},
{
 "colCount": 4,
 "frameCount": 24,
 "frameDuration": 41,
 "levels": [
  {
   "url": "media/panorama_76DBDE64_7966_1116_41DE_3E095CADAC22_1_HS_0_0.png",
   "width": 1080,
   "class": "ImageResourceLevel",
   "height": 720
  }
 ],
 "id": "AnimatedImageResource_6B5B0806_797E_3113_41CD_D9A516E15044",
 "rowCount": 6,
 "class": "AnimatedImageResource"
},
{
 "colCount": 4,
 "frameCount": 24,
 "frameDuration": 41,
 "levels": [
  {
   "url": "media/panorama_76DBDE64_7966_1116_41DE_3E095CADAC22_0_HS_1_0.png",
   "width": 1080,
   "class": "ImageResourceLevel",
   "height": 720
  }
 ],
 "id": "AnimatedImageResource_689AAD3B_799B_88D2_41C7_E62A0C715A11",
 "rowCount": 6,
 "class": "AnimatedImageResource"
},
{
 "colCount": 4,
 "frameCount": 24,
 "frameDuration": 41,
 "levels": [
  {
   "url": "media/panorama_7334C51E_795E_1332_41D3_A11F441094B5_0_HS_0_0.png",
   "width": 1080,
   "class": "ImageResourceLevel",
   "height": 720
  }
 ],
 "id": "AnimatedImageResource_635F3FDE_795E_2F33_41D7_5E8DBEFB51E5",
 "rowCount": 6,
 "class": "AnimatedImageResource"
},
{
 "colCount": 4,
 "frameCount": 24,
 "frameDuration": 41,
 "levels": [
  {
   "url": "media/panorama_7334C51E_795E_1332_41D3_A11F441094B5_0_HS_1_0.png",
   "width": 1080,
   "class": "ImageResourceLevel",
   "height": 720
  }
 ],
 "id": "AnimatedImageResource_635FEFDE_795E_2F33_41B7_DDF2FBD1D1FD",
 "rowCount": 6,
 "class": "AnimatedImageResource"
},
{
 "colCount": 4,
 "frameCount": 24,
 "frameDuration": 41,
 "levels": [
  {
   "url": "media/panorama_732C4028_795E_111F_41D2_D52E4FD149C5_0_HS_0_0.png",
   "width": 1080,
   "class": "ImageResourceLevel",
   "height": 720
  }
 ],
 "id": "AnimatedImageResource_635CCFDA_795E_2F33_41A5_C98D48ADF341",
 "rowCount": 6,
 "class": "AnimatedImageResource"
},
{
 "colCount": 4,
 "frameCount": 24,
 "frameDuration": 41,
 "levels": [
  {
   "url": "media/panorama_732C4028_795E_111F_41D2_D52E4FD149C5_0_HS_1_0.png",
   "width": 1080,
   "class": "ImageResourceLevel",
   "height": 720
  }
 ],
 "id": "AnimatedImageResource_635CFFDA_795E_2F30_41DA_FB816E8C6E40",
 "rowCount": 6,
 "class": "AnimatedImageResource"
},
{
 "toolTipBorderSize": 1,
 "horizontalAlign": "center",
 "maxHeight": 1080,
 "maxWidth": 1080,
 "id": "Image_F67FA20C_FA2F_E646_41EF_1DF0E5251CDD",
 "backgroundOpacity": 0,
 "toolTipDisplayTime": 600,
 "toolTipPaddingLeft": 6,
 "toolTipPaddingTop": 4,
 "toolTipShadowOpacity": 1,
 "width": "100%",
 "toolTipBorderRadius": 3,
 "borderRadius": 0,
 "toolTipFontStyle": "normal",
 "url": "skin/Image_F67FA20C_FA2F_E646_41EF_1DF0E5251CDD.png",
 "paddingLeft": 0,
 "minHeight": 1,
 "toolTipFontFamily": "Arial",
 "propagateClick": false,
 "toolTipTextShadowOpacity": 0,
 "paddingRight": 0,
 "height": 52,
 "verticalAlign": "middle",
 "toolTipBorderColor": "#767676",
 "minWidth": 1,
 "toolTipShadowHorizontalLength": 0,
 "toolTipFontColor": "#606060",
 "toolTipShadowBlurRadius": 3,
 "toolTipBackgroundColor": "#F6F6F6",
 "class": "Image",
 "toolTipTextShadowColor": "#000000",
 "toolTipOpacity": 1,
 "toolTipShadowSpread": 0,
 "toolTipShadowVerticalLength": 0,
 "paddingTop": 0,
 "toolTipPaddingBottom": 4,
 "paddingBottom": 0,
 "toolTipFontSize": "1.11vmin",
 "borderSize": 0,
 "toolTipTextShadowBlurRadius": 3,
 "click": "this.openLink('files/file_F5105FE7_FA53_7DC3_41B8_611D82F2D70B.pdf', '_blank')",
 "toolTipShadowColor": "#333333",
 "scaleMode": "fit_inside",
 "data": {
  "name": "Image1931"
 },
 "shadow": false,
 "toolTipFontWeight": "normal",
 "cursor": "hand",
 "toolTip": "Buku Panduan",
 "toolTipPaddingRight": 6
}],
 "backgroundPreloadEnabled": true,
 "class": "Player",
 "paddingTop": 0,
 "paddingBottom": 0,
 "borderSize": 0,
 "height": "100%",
 "contentOpaque": false,
 "scripts": {
  "resumePlayers": function(players, onlyResumeCameraIfPanorama){  for(var i = 0; i<players.length; ++i){ var player = players[i]; if(onlyResumeCameraIfPanorama && player.get('class') == 'PanoramaPlayer' && typeof player.get('video') === 'undefined'){ player.resumeCamera(); } else{ player.play(); } } },
  "getCurrentPlayers": function(){  var players = this.getByClassName('PanoramaPlayer'); players = players.concat(this.getByClassName('VideoPlayer')); players = players.concat(this.getByClassName('Video360Player')); players = players.concat(this.getByClassName('PhotoAlbumPlayer')); return players; },
  "fixTogglePlayPauseButton": function(player){  var state = player.get('state'); var buttons = player.get('buttonPlayPause'); if(typeof buttons !== 'undefined' && player.get('state') == 'playing'){ if(!Array.isArray(buttons)) buttons = [buttons]; for(var i = 0; i<buttons.length; ++i) buttons[i].set('pressed', true); } },
  "stopAndGoCamera": function(camera, ms){  var sequence = camera.get('initialSequence'); sequence.pause(); var timeoutFunction = function(){ sequence.play(); }; setTimeout(timeoutFunction, ms); },
  "loadFromCurrentMediaPlayList": function(playList, delta){  var currentIndex = playList.get('selectedIndex'); var totalItems = playList.get('items').length; var newIndex = (currentIndex + delta) % totalItems; while(newIndex < 0){ newIndex = totalItems + newIndex; }; if(currentIndex != newIndex){ playList.set('selectedIndex', newIndex); } },
  "setStartTimeVideo": function(video, time){  var items = this.getPlayListItems(video); var startTimeBackup = []; var restoreStartTimeFunc = function() { for(var i = 0; i<items.length; ++i){ var item = items[i]; item.set('startTime', startTimeBackup[i]); item.unbind('stop', restoreStartTimeFunc, this); } }; for(var i = 0; i<items.length; ++i) { var item = items[i]; var player = item.get('player'); if(player.get('video') == video && player.get('state') == 'playing') { player.seek(time); } else { startTimeBackup.push(item.get('startTime')); item.set('startTime', time); item.bind('stop', restoreStartTimeFunc, this); } } },
  "triggerOverlay": function(overlay, eventName){  if(overlay.get('areas') != undefined) { var areas = overlay.get('areas'); for(var i = 0; i<areas.length; ++i) { areas[i].trigger(eventName); } } else { overlay.trigger(eventName); } },
  "pauseCurrentPlayers": function(onlyPauseCameraIfPanorama){  var players = this.getCurrentPlayers(); var i = players.length; while(i-- > 0){ var player = players[i]; if(player.get('state') == 'playing') { if(onlyPauseCameraIfPanorama && player.get('class') == 'PanoramaPlayer' && typeof player.get('video') === 'undefined'){ player.pauseCamera(); } else { player.pause(); } } else { players.splice(i, 1); } } return players; },
  "historyGoBack": function(playList){  var history = this.get('data')['history'][playList.get('id')]; if(history != undefined) { history.back(); } },
  "existsKey": function(key){  return key in window; },
  "syncPlaylists": function(playLists){  var changeToMedia = function(media, playListDispatched){ for(var i = 0, count = playLists.length; i<count; ++i){ var playList = playLists[i]; if(playList != playListDispatched){ var items = playList.get('items'); for(var j = 0, countJ = items.length; j<countJ; ++j){ if(items[j].get('media') == media){ if(playList.get('selectedIndex') != j){ playList.set('selectedIndex', j); } break; } } } } }; var changeFunction = function(event){ var playListDispatched = event.source; var selectedIndex = playListDispatched.get('selectedIndex'); if(selectedIndex < 0) return; var media = playListDispatched.get('items')[selectedIndex].get('media'); changeToMedia(media, playListDispatched); }; var mapPlayerChangeFunction = function(event){ var panoramaMapLocation = event.source.get('panoramaMapLocation'); if(panoramaMapLocation){ var map = panoramaMapLocation.get('map'); changeToMedia(map); } }; for(var i = 0, count = playLists.length; i<count; ++i){ playLists[i].bind('change', changeFunction, this); } var mapPlayers = this.getByClassName('MapPlayer'); for(var i = 0, count = mapPlayers.length; i<count; ++i){ mapPlayers[i].bind('panoramaMapLocation_change', mapPlayerChangeFunction, this); } },
  "pauseGlobalAudiosWhilePlayItem": function(playList, index, exclude){  var self = this; var item = playList.get('items')[index]; var media = item.get('media'); var player = item.get('player'); var caller = media.get('id'); var endFunc = function(){ if(playList.get('selectedIndex') != index) { if(hasState){ player.unbind('stateChange', stateChangeFunc, self); } self.resumeGlobalAudios(caller); } }; var stateChangeFunc = function(event){ var state = event.data.state; if(state == 'stopped'){ this.resumeGlobalAudios(caller); } else if(state == 'playing'){ this.pauseGlobalAudios(caller, exclude); } }; var mediaClass = media.get('class'); var hasState = mediaClass == 'Video360' || mediaClass == 'Video'; if(hasState){ player.bind('stateChange', stateChangeFunc, this); } this.pauseGlobalAudios(caller, exclude); this.executeFunctionWhenChange(playList, index, endFunc, endFunc); },
  "getOverlays": function(media){  switch(media.get('class')){ case 'Panorama': var overlays = media.get('overlays').concat() || []; var frames = media.get('frames'); for(var j = 0; j<frames.length; ++j){ overlays = overlays.concat(frames[j].get('overlays') || []); } return overlays; case 'Video360': case 'Map': return media.get('overlays') || []; default: return []; } },
  "setCameraSameSpotAsMedia": function(camera, media){  var player = this.getCurrentPlayerWithMedia(media); if(player != undefined) { var position = camera.get('initialPosition'); position.set('yaw', player.get('yaw')); position.set('pitch', player.get('pitch')); position.set('hfov', player.get('hfov')); } },
  "getPanoramaOverlayByName": function(panorama, name){  var overlays = this.getOverlays(panorama); for(var i = 0, count = overlays.length; i<count; ++i){ var overlay = overlays[i]; var data = overlay.get('data'); if(data != undefined && data.label == name){ return overlay; } } return undefined; },
  "resumeGlobalAudios": function(caller){  if (window.pauseGlobalAudiosState == undefined || !(caller in window.pauseGlobalAudiosState)) return; var audiosPaused = window.pauseGlobalAudiosState[caller]; delete window.pauseGlobalAudiosState[caller]; var values = Object.values(window.pauseGlobalAudiosState); for (var i = 0, count = values.length; i<count; ++i) { var objAudios = values[i]; for (var j = audiosPaused.length-1; j>=0; --j) { var a = audiosPaused[j]; if(objAudios.indexOf(a) != -1) audiosPaused.splice(j, 1); } } for (var i = 0, count = audiosPaused.length; i<count; ++i) { var a = audiosPaused[i]; if (a.get('state') == 'paused') a.play(); } },
  "updateMediaLabelFromPlayList": function(playList, htmlText, playListItemStopToDispose){  var changeFunction = function(){ var index = playList.get('selectedIndex'); if(index >= 0){ var beginFunction = function(){ playListItem.unbind('begin', beginFunction); setMediaLabel(index); }; var setMediaLabel = function(index){ var media = playListItem.get('media'); var text = media.get('data'); if(!text) text = media.get('label'); setHtml(text); }; var setHtml = function(text){ if(text !== undefined) { htmlText.set('html', '<div style=\"text-align:left\"><SPAN STYLE=\"color:#FFFFFF;font-size:12px;font-family:Verdana\"><span color=\"white\" font-family=\"Verdana\" font-size=\"12px\">' + text + '</SPAN></div>'); } else { htmlText.set('html', ''); } }; var playListItem = playList.get('items')[index]; if(htmlText.get('html')){ setHtml('Loading...'); playListItem.bind('begin', beginFunction); } else{ setMediaLabel(index); } } }; var disposeFunction = function(){ htmlText.set('html', undefined); playList.unbind('change', changeFunction, this); playListItemStopToDispose.unbind('stop', disposeFunction, this); }; if(playListItemStopToDispose){ playListItemStopToDispose.bind('stop', disposeFunction, this); } playList.bind('change', changeFunction, this); changeFunction(); },
  "shareFacebook": function(url){  window.open('https://www.facebook.com/sharer/sharer.php?u=' + url, '_blank'); },
  "initGA": function(){  var sendFunc = function(category, event, label) { ga('send', 'event', category, event, label); }; var media = this.getByClassName('Panorama'); media = media.concat(this.getByClassName('Video360')); media = media.concat(this.getByClassName('Map')); for(var i = 0, countI = media.length; i<countI; ++i){ var m = media[i]; var mediaLabel = m.get('label'); var overlays = this.getOverlays(m); for(var j = 0, countJ = overlays.length; j<countJ; ++j){ var overlay = overlays[j]; var overlayLabel = overlay.get('data') != undefined ? mediaLabel + ' - ' + overlay.get('data')['label'] : mediaLabel; switch(overlay.get('class')) { case 'HotspotPanoramaOverlay': case 'HotspotMapOverlay': var areas = overlay.get('areas'); for (var z = 0; z<areas.length; ++z) { areas[z].bind('click', sendFunc.bind(this, 'Hotspot', 'click', overlayLabel), this); } break; case 'CeilingCapPanoramaOverlay': case 'TripodCapPanoramaOverlay': overlay.bind('click', sendFunc.bind(this, 'Cap', 'click', overlayLabel), this); break; } } } var components = this.getByClassName('Button'); components = components.concat(this.getByClassName('IconButton')); for(var i = 0, countI = components.length; i<countI; ++i){ var c = components[i]; var componentLabel = c.get('data')['name']; c.bind('click', sendFunc.bind(this, 'Skin', 'click', componentLabel), this); } var items = this.getByClassName('PlayListItem'); var media2Item = {}; for(var i = 0, countI = items.length; i<countI; ++i) { var item = items[i]; var media = item.get('media'); if(!(media.get('id') in media2Item)) { item.bind('begin', sendFunc.bind(this, 'Media', 'play', media.get('label')), this); media2Item[media.get('id')] = item; } } },
  "getGlobalAudio": function(audio){  var audios = window.currentGlobalAudios; if(audios != undefined && audio.get('id') in audios){ audio = audios[audio.get('id')]; } return audio; },
  "getMediaFromPlayer": function(player){  switch(player.get('class')){ case 'PanoramaPlayer': return player.get('panorama') || player.get('video'); case 'VideoPlayer': case 'Video360Player': return player.get('video'); case 'PhotoAlbumPlayer': return player.get('photoAlbum'); case 'MapPlayer': return player.get('map'); } },
  "loopAlbum": function(playList, index){  var playListItem = playList.get('items')[index]; var player = playListItem.get('player'); var loopFunction = function(){ player.play(); }; this.executeFunctionWhenChange(playList, index, loopFunction); },
  "getPlayListWithMedia": function(media, onlySelected){  var playLists = this.getByClassName('PlayList'); for(var i = 0, count = playLists.length; i<count; ++i){ var playList = playLists[i]; if(onlySelected && playList.get('selectedIndex') == -1) continue; if(this.getPlayListItemByMedia(playList, media) != undefined) return playList; } return undefined; },
  "stopGlobalAudio": function(audio){  var audios = window.currentGlobalAudios; if(audios){ audio = audios[audio.get('id')]; if(audio){ delete audios[audio.get('id')]; if(Object.keys(audios).length == 0){ window.currentGlobalAudios = undefined; } } } if(audio) audio.stop(); },
  "showPopupPanoramaOverlay": function(popupPanoramaOverlay, closeButtonProperties, imageHD, toggleImage, toggleImageHD, autoCloseMilliSeconds, audio, stopBackgroundAudio){  var self = this; this.MainViewer.set('toolTipEnabled', false); var cardboardEnabled = this.isCardboardViewMode(); if(!cardboardEnabled) { var zoomImage = this.zoomImagePopupPanorama; var showDuration = popupPanoramaOverlay.get('showDuration'); var hideDuration = popupPanoramaOverlay.get('hideDuration'); var playersPaused = this.pauseCurrentPlayers(audio == null || !stopBackgroundAudio); var popupMaxWidthBackup = popupPanoramaOverlay.get('popupMaxWidth'); var popupMaxHeightBackup = popupPanoramaOverlay.get('popupMaxHeight'); var showEndFunction = function() { var loadedFunction = function(){ if(!self.isCardboardViewMode()) popupPanoramaOverlay.set('visible', false); }; popupPanoramaOverlay.unbind('showEnd', showEndFunction, self); popupPanoramaOverlay.set('showDuration', 1); popupPanoramaOverlay.set('hideDuration', 1); self.showPopupImage(imageHD, toggleImageHD, popupPanoramaOverlay.get('popupMaxWidth'), popupPanoramaOverlay.get('popupMaxHeight'), null, null, closeButtonProperties, autoCloseMilliSeconds, audio, stopBackgroundAudio, loadedFunction, hideFunction); }; var hideFunction = function() { var restoreShowDurationFunction = function(){ popupPanoramaOverlay.unbind('showEnd', restoreShowDurationFunction, self); popupPanoramaOverlay.set('visible', false); popupPanoramaOverlay.set('showDuration', showDuration); popupPanoramaOverlay.set('popupMaxWidth', popupMaxWidthBackup); popupPanoramaOverlay.set('popupMaxHeight', popupMaxHeightBackup); }; self.resumePlayers(playersPaused, audio == null || !stopBackgroundAudio); var currentWidth = zoomImage.get('imageWidth'); var currentHeight = zoomImage.get('imageHeight'); popupPanoramaOverlay.bind('showEnd', restoreShowDurationFunction, self, true); popupPanoramaOverlay.set('showDuration', 1); popupPanoramaOverlay.set('hideDuration', hideDuration); popupPanoramaOverlay.set('popupMaxWidth', currentWidth); popupPanoramaOverlay.set('popupMaxHeight', currentHeight); if(popupPanoramaOverlay.get('visible')) restoreShowDurationFunction(); else popupPanoramaOverlay.set('visible', true); self.MainViewer.set('toolTipEnabled', true); }; if(!imageHD){ imageHD = popupPanoramaOverlay.get('image'); } if(!toggleImageHD && toggleImage){ toggleImageHD = toggleImage; } popupPanoramaOverlay.bind('showEnd', showEndFunction, this, true); } else { var hideEndFunction = function() { self.resumePlayers(playersPaused, audio == null || stopBackgroundAudio); if(audio){ if(stopBackgroundAudio){ self.resumeGlobalAudios(); } self.stopGlobalAudio(audio); } popupPanoramaOverlay.unbind('hideEnd', hideEndFunction, self); self.MainViewer.set('toolTipEnabled', true); }; var playersPaused = this.pauseCurrentPlayers(audio == null || !stopBackgroundAudio); if(audio){ if(stopBackgroundAudio){ this.pauseGlobalAudios(); } this.playGlobalAudio(audio); } popupPanoramaOverlay.bind('hideEnd', hideEndFunction, this, true); } popupPanoramaOverlay.set('visible', true); },
  "playGlobalAudioWhilePlay": function(playList, index, audio, endCallback){  var changeFunction = function(event){ if(event.data.previousSelectedIndex == index){ this.stopGlobalAudio(audio); if(isPanorama) { var media = playListItem.get('media'); var audios = media.get('audios'); audios.splice(audios.indexOf(audio), 1); media.set('audios', audios); } playList.unbind('change', changeFunction, this); if(endCallback) endCallback(); } }; var audios = window.currentGlobalAudios; if(audios && audio.get('id') in audios){ audio = audios[audio.get('id')]; if(audio.get('state') != 'playing'){ audio.play(); } return audio; } playList.bind('change', changeFunction, this); var playListItem = playList.get('items')[index]; var isPanorama = playListItem.get('class') == 'PanoramaPlayListItem'; if(isPanorama) { var media = playListItem.get('media'); var audios = (media.get('audios') || []).slice(); if(audio.get('class') == 'MediaAudio') { var panoramaAudio = this.rootPlayer.createInstance('PanoramaAudio'); panoramaAudio.set('autoplay', false); panoramaAudio.set('audio', audio.get('audio')); panoramaAudio.set('loop', audio.get('loop')); panoramaAudio.set('id', audio.get('id')); var stateChangeFunctions = audio.getBindings('stateChange'); for(var i = 0; i<stateChangeFunctions.length; ++i){ var f = stateChangeFunctions[i]; if(typeof f == 'string') f = new Function('event', f); panoramaAudio.bind('stateChange', f, this); } audio = panoramaAudio; } audios.push(audio); media.set('audios', audios); } return this.playGlobalAudio(audio, endCallback); },
  "historyGoForward": function(playList){  var history = this.get('data')['history'][playList.get('id')]; if(history != undefined) { history.forward(); } },
  "setComponentVisibility": function(component, visible, applyAt, effect, propertyEffect, ignoreClearTimeout){  var keepVisibility = this.getKey('keepVisibility_' + component.get('id')); if(keepVisibility) return; this.unregisterKey('visibility_'+component.get('id')); var changeVisibility = function(){ if(effect && propertyEffect){ component.set(propertyEffect, effect); } component.set('visible', visible); if(component.get('class') == 'ViewerArea'){ try{ if(visible) component.restart(); else if(component.get('playbackState') == 'playing') component.pause(); } catch(e){}; } }; var effectTimeoutName = 'effectTimeout_'+component.get('id'); if(!ignoreClearTimeout && window.hasOwnProperty(effectTimeoutName)){ var effectTimeout = window[effectTimeoutName]; if(effectTimeout instanceof Array){ for(var i=0; i<effectTimeout.length; i++){ clearTimeout(effectTimeout[i]) } }else{ clearTimeout(effectTimeout); } delete window[effectTimeoutName]; } else if(visible == component.get('visible') && !ignoreClearTimeout) return; if(applyAt && applyAt > 0){ var effectTimeout = setTimeout(function(){ if(window[effectTimeoutName] instanceof Array) { var arrayTimeoutVal = window[effectTimeoutName]; var index = arrayTimeoutVal.indexOf(effectTimeout); arrayTimeoutVal.splice(index, 1); if(arrayTimeoutVal.length == 0){ delete window[effectTimeoutName]; } }else{ delete window[effectTimeoutName]; } changeVisibility(); }, applyAt); if(window.hasOwnProperty(effectTimeoutName)){ window[effectTimeoutName] = [window[effectTimeoutName], effectTimeout]; }else{ window[effectTimeoutName] = effectTimeout; } } else{ changeVisibility(); } },
  "getPixels": function(value){  var result = new RegExp('((\\+|\\-)?\\d+(\\.\\d*)?)(px|vw|vh|vmin|vmax)?', 'i').exec(value); if (result == undefined) { return 0; } var num = parseFloat(result[1]); var unit = result[4]; var vw = this.rootPlayer.get('actualWidth') / 100; var vh = this.rootPlayer.get('actualHeight') / 100; switch(unit) { case 'vw': return num * vw; case 'vh': return num * vh; case 'vmin': return num * Math.min(vw, vh); case 'vmax': return num * Math.max(vw, vh); default: return num; } },
  "getKey": function(key){  return window[key]; },
  "init": function(){  if(!Object.hasOwnProperty('values')) { Object.values = function(o){ return Object.keys(o).map(function(e) { return o[e]; }); }; } var history = this.get('data')['history']; var playListChangeFunc = function(e){ var playList = e.source; var index = playList.get('selectedIndex'); if(index < 0) return; var id = playList.get('id'); if(!history.hasOwnProperty(id)) history[id] = new HistoryData(playList); history[id].add(index); }; var playLists = this.getByClassName('PlayList'); for(var i = 0, count = playLists.length; i<count; ++i) { var playList = playLists[i]; playList.bind('change', playListChangeFunc, this); } },
  "getMediaWidth": function(media){  switch(media.get('class')){ case 'Video360': var res = media.get('video'); if(res instanceof Array){ var maxW=0; for(var i=0; i<res.length; i++){ var r = res[i]; if(r.get('width') > maxW) maxW = r.get('width'); } return maxW; }else{ return r.get('width') } default: return media.get('width'); } },
  "updateVideoCues": function(playList, index){  var playListItem = playList.get('items')[index]; var video = playListItem.get('media'); if(video.get('cues').length == 0) return; var player = playListItem.get('player'); var cues = []; var changeFunction = function(){ if(playList.get('selectedIndex') != index){ video.unbind('cueChange', cueChangeFunction, this); playList.unbind('change', changeFunction, this); } }; var cueChangeFunction = function(event){ var activeCues = event.data.activeCues; for(var i = 0, count = cues.length; i<count; ++i){ var cue = cues[i]; if(activeCues.indexOf(cue) == -1 && (cue.get('startTime') > player.get('currentTime') || cue.get('endTime') < player.get('currentTime')+0.5)){ cue.trigger('end'); } } cues = activeCues; }; video.bind('cueChange', cueChangeFunction, this); playList.bind('change', changeFunction, this); },
  "shareWhatsapp": function(url){  window.open('https://api.whatsapp.com/send/?text=' + encodeURIComponent(url), '_blank'); },
  "showComponentsWhileMouseOver": function(parentComponent, components, durationVisibleWhileOut){  var setVisibility = function(visible){ for(var i = 0, length = components.length; i<length; i++){ var component = components[i]; if(component.get('class') == 'HTMLText' && (component.get('html') == '' || component.get('html') == undefined)) { continue; } component.set('visible', visible); } }; if (this.rootPlayer.get('touchDevice') == true){ setVisibility(true); } else { var timeoutID = -1; var rollOverFunction = function(){ setVisibility(true); if(timeoutID >= 0) clearTimeout(timeoutID); parentComponent.unbind('rollOver', rollOverFunction, this); parentComponent.bind('rollOut', rollOutFunction, this); }; var rollOutFunction = function(){ var timeoutFunction = function(){ setVisibility(false); parentComponent.unbind('rollOver', rollOverFunction, this); }; parentComponent.unbind('rollOut', rollOutFunction, this); parentComponent.bind('rollOver', rollOverFunction, this); timeoutID = setTimeout(timeoutFunction, durationVisibleWhileOut); }; parentComponent.bind('rollOver', rollOverFunction, this); } },
  "getMediaHeight": function(media){  switch(media.get('class')){ case 'Video360': var res = media.get('video'); if(res instanceof Array){ var maxH=0; for(var i=0; i<res.length; i++){ var r = res[i]; if(r.get('height') > maxH) maxH = r.get('height'); } return maxH; }else{ return r.get('height') } default: return media.get('height'); } },
  "visibleComponentsIfPlayerFlagEnabled": function(components, playerFlag){  var enabled = this.get(playerFlag); for(var i in components){ components[i].set('visible', enabled); } },
  "getComponentByName": function(name){  var list = this.getByClassName('UIComponent'); for(var i = 0, count = list.length; i<count; ++i){ var component = list[i]; var data = component.get('data'); if(data != undefined && data.name == name){ return component; } } return undefined; },
  "shareTwitter": function(url){  window.open('https://twitter.com/intent/tweet?source=webclient&url=' + url, '_blank'); },
  "playAudioList": function(audios){  if(audios.length == 0) return; var currentAudioCount = -1; var currentAudio; var playGlobalAudioFunction = this.playGlobalAudio; var playNext = function(){ if(++currentAudioCount >= audios.length) currentAudioCount = 0; currentAudio = audios[currentAudioCount]; playGlobalAudioFunction(currentAudio, playNext); }; playNext(); },
  "cloneCamera": function(camera){  var newCamera = this.rootPlayer.createInstance(camera.get('class')); newCamera.set('id', camera.get('id') + '_copy'); newCamera.set('idleSequence', camera.get('initialSequence')); return newCamera; },
  "setEndToItemIndex": function(playList, fromIndex, toIndex){  var endFunction = function(){ if(playList.get('selectedIndex') == fromIndex) playList.set('selectedIndex', toIndex); }; this.executeFunctionWhenChange(playList, fromIndex, endFunction); },
  "setPanoramaCameraWithSpot": function(playListItem, yaw, pitch){  var panorama = playListItem.get('media'); var newCamera = this.cloneCamera(playListItem.get('camera')); var initialPosition = newCamera.get('initialPosition'); initialPosition.set('yaw', yaw); initialPosition.set('pitch', pitch); this.startPanoramaWithCamera(panorama, newCamera); },
  "unregisterKey": function(key){  delete window[key]; },
  "setStartTimeVideoSync": function(video, player){  this.setStartTimeVideo(video, player.get('currentTime')); },
  "setOverlayBehaviour": function(overlay, media, action){  var executeFunc = function() { switch(action){ case 'triggerClick': this.triggerOverlay(overlay, 'click'); break; case 'stop': case 'play': case 'pause': overlay[action](); break; case 'togglePlayPause': case 'togglePlayStop': if(overlay.get('state') == 'playing') overlay[action == 'togglePlayPause' ? 'pause' : 'stop'](); else overlay.play(); break; } if(window.overlaysDispatched == undefined) window.overlaysDispatched = {}; var id = overlay.get('id'); window.overlaysDispatched[id] = true; setTimeout(function(){ delete window.overlaysDispatched[id]; }, 2000); }; if(window.overlaysDispatched != undefined && overlay.get('id') in window.overlaysDispatched) return; var playList = this.getPlayListWithMedia(media, true); if(playList != undefined){ var item = this.getPlayListItemByMedia(playList, media); if(playList.get('items').indexOf(item) != playList.get('selectedIndex')){ var beginFunc = function(e){ item.unbind('begin', beginFunc, this); executeFunc.call(this); }; item.bind('begin', beginFunc, this); return; } } executeFunc.call(this); },
  "changeBackgroundWhilePlay": function(playList, index, color){  var stopFunction = function(event){ playListItem.unbind('stop', stopFunction, this); if((color == viewerArea.get('backgroundColor')) && (colorRatios == viewerArea.get('backgroundColorRatios'))){ viewerArea.set('backgroundColor', backgroundColorBackup); viewerArea.set('backgroundColorRatios', backgroundColorRatiosBackup); } }; var playListItem = playList.get('items')[index]; var player = playListItem.get('player'); var viewerArea = player.get('viewerArea'); var backgroundColorBackup = viewerArea.get('backgroundColor'); var backgroundColorRatiosBackup = viewerArea.get('backgroundColorRatios'); var colorRatios = [0]; if((color != backgroundColorBackup) || (colorRatios != backgroundColorRatiosBackup)){ viewerArea.set('backgroundColor', color); viewerArea.set('backgroundColorRatios', colorRatios); playListItem.bind('stop', stopFunction, this); } },
  "executeFunctionWhenChange": function(playList, index, endFunction, changeFunction){  var endObject = undefined; var changePlayListFunction = function(event){ if(event.data.previousSelectedIndex == index){ if(changeFunction) changeFunction.call(this); if(endFunction && endObject) endObject.unbind('end', endFunction, this); playList.unbind('change', changePlayListFunction, this); } }; if(endFunction){ var playListItem = playList.get('items')[index]; if(playListItem.get('class') == 'PanoramaPlayListItem'){ var camera = playListItem.get('camera'); if(camera != undefined) endObject = camera.get('initialSequence'); if(endObject == undefined) endObject = camera.get('idleSequence'); } else{ endObject = playListItem.get('media'); } if(endObject){ endObject.bind('end', endFunction, this); } } playList.bind('change', changePlayListFunction, this); },
  "showPopupMedia": function(w, media, playList, popupMaxWidth, popupMaxHeight, autoCloseWhenFinished, stopAudios){  var self = this; var closeFunction = function(){ playList.set('selectedIndex', -1); self.MainViewer.set('toolTipEnabled', true); if(stopAudios) { self.resumeGlobalAudios(); } this.resumePlayers(playersPaused, !stopAudios); if(isVideo) { this.unbind('resize', resizeFunction, this); } w.unbind('close', closeFunction, this); }; var endFunction = function(){ w.hide(); }; var resizeFunction = function(){ var getWinValue = function(property){ return w.get(property) || 0; }; var parentWidth = self.get('actualWidth'); var parentHeight = self.get('actualHeight'); var mediaWidth = self.getMediaWidth(media); var mediaHeight = self.getMediaHeight(media); var popupMaxWidthNumber = parseFloat(popupMaxWidth) / 100; var popupMaxHeightNumber = parseFloat(popupMaxHeight) / 100; var windowWidth = popupMaxWidthNumber * parentWidth; var windowHeight = popupMaxHeightNumber * parentHeight; var footerHeight = getWinValue('footerHeight'); var headerHeight = getWinValue('headerHeight'); if(!headerHeight) { var closeButtonHeight = getWinValue('closeButtonIconHeight') + getWinValue('closeButtonPaddingTop') + getWinValue('closeButtonPaddingBottom'); var titleHeight = self.getPixels(getWinValue('titleFontSize')) + getWinValue('titlePaddingTop') + getWinValue('titlePaddingBottom'); headerHeight = closeButtonHeight > titleHeight ? closeButtonHeight : titleHeight; headerHeight += getWinValue('headerPaddingTop') + getWinValue('headerPaddingBottom'); } var contentWindowWidth = windowWidth - getWinValue('bodyPaddingLeft') - getWinValue('bodyPaddingRight') - getWinValue('paddingLeft') - getWinValue('paddingRight'); var contentWindowHeight = windowHeight - headerHeight - footerHeight - getWinValue('bodyPaddingTop') - getWinValue('bodyPaddingBottom') - getWinValue('paddingTop') - getWinValue('paddingBottom'); var parentAspectRatio = contentWindowWidth / contentWindowHeight; var mediaAspectRatio = mediaWidth / mediaHeight; if(parentAspectRatio > mediaAspectRatio) { windowWidth = contentWindowHeight * mediaAspectRatio + getWinValue('bodyPaddingLeft') + getWinValue('bodyPaddingRight') + getWinValue('paddingLeft') + getWinValue('paddingRight'); } else { windowHeight = contentWindowWidth / mediaAspectRatio + headerHeight + footerHeight + getWinValue('bodyPaddingTop') + getWinValue('bodyPaddingBottom') + getWinValue('paddingTop') + getWinValue('paddingBottom'); } if(windowWidth > parentWidth * popupMaxWidthNumber) { windowWidth = parentWidth * popupMaxWidthNumber; } if(windowHeight > parentHeight * popupMaxHeightNumber) { windowHeight = parentHeight * popupMaxHeightNumber; } w.set('width', windowWidth); w.set('height', windowHeight); w.set('x', (parentWidth - getWinValue('actualWidth')) * 0.5); w.set('y', (parentHeight - getWinValue('actualHeight')) * 0.5); }; if(autoCloseWhenFinished){ this.executeFunctionWhenChange(playList, 0, endFunction); } var mediaClass = media.get('class'); var isVideo = mediaClass == 'Video' || mediaClass == 'Video360'; playList.set('selectedIndex', 0); if(isVideo){ this.bind('resize', resizeFunction, this); resizeFunction(); playList.get('items')[0].get('player').play(); } else { w.set('width', popupMaxWidth); w.set('height', popupMaxHeight); } this.MainViewer.set('toolTipEnabled', false); if(stopAudios) { this.pauseGlobalAudios(); } var playersPaused = this.pauseCurrentPlayers(!stopAudios); w.bind('close', closeFunction, this); w.show(this, true); },
  "keepComponentVisibility": function(component, keep){  var key = 'keepVisibility_' + component.get('id'); var value = this.getKey(key); if(value == undefined && keep) { this.registerKey(key, keep); } else if(value != undefined && !keep) { this.unregisterKey(key); } },
  "pauseGlobalAudio": function(audio){  var audios = window.currentGlobalAudios; if(audios){ audio = audios[audio.get('id')]; } if(audio.get('state') == 'playing') audio.pause(); },
  "getPlayListItemByMedia": function(playList, media){  var items = playList.get('items'); for(var j = 0, countJ = items.length; j<countJ; ++j){ var item = items[j]; if(item.get('media') == media) return item; } return undefined; },
  "getPlayListItems": function(media, player){  var itemClass = (function() { switch(media.get('class')) { case 'Panorama': case 'LivePanorama': case 'HDRPanorama': return 'PanoramaPlayListItem'; case 'Video360': return 'Video360PlayListItem'; case 'PhotoAlbum': return 'PhotoAlbumPlayListItem'; case 'Map': return 'MapPlayListItem'; case 'Video': return 'VideoPlayListItem'; } })(); if (itemClass != undefined) { var items = this.getByClassName(itemClass); for (var i = items.length-1; i>=0; --i) { var item = items[i]; if(item.get('media') != media || (player != undefined && item.get('player') != player)) { items.splice(i, 1); } } return items; } else { return []; } },
  "autotriggerAtStart": function(playList, callback, once){  var onChange = function(event){ callback(); if(once == true) playList.unbind('change', onChange, this); }; playList.bind('change', onChange, this); },
  "registerKey": function(key, value){  window[key] = value; },
  "getActivePlayerWithViewer": function(viewerArea){  var players = this.getByClassName('PanoramaPlayer'); players = players.concat(this.getByClassName('VideoPlayer')); players = players.concat(this.getByClassName('Video360Player')); players = players.concat(this.getByClassName('PhotoAlbumPlayer')); players = players.concat(this.getByClassName('MapPlayer')); var i = players.length; while(i-- > 0){ var player = players[i]; if(player.get('viewerArea') == viewerArea) { var playerClass = player.get('class'); if(playerClass == 'PanoramaPlayer' && (player.get('panorama') != undefined || player.get('video') != undefined)) return player; else if((playerClass == 'VideoPlayer' || playerClass == 'Video360Player') && player.get('video') != undefined) return player; else if(playerClass == 'PhotoAlbumPlayer' && player.get('photoAlbum') != undefined) return player; else if(playerClass == 'MapPlayer' && player.get('map') != undefined) return player; } } return undefined; },
  "showPopupPanoramaVideoOverlay": function(popupPanoramaOverlay, closeButtonProperties, stopAudios){  var self = this; var showEndFunction = function() { popupPanoramaOverlay.unbind('showEnd', showEndFunction); closeButton.bind('click', hideFunction, this); setCloseButtonPosition(); closeButton.set('visible', true); }; var endFunction = function() { if(!popupPanoramaOverlay.get('loop')) hideFunction(); }; var hideFunction = function() { self.MainViewer.set('toolTipEnabled', true); popupPanoramaOverlay.set('visible', false); closeButton.set('visible', false); closeButton.unbind('click', hideFunction, self); popupPanoramaOverlay.unbind('end', endFunction, self); popupPanoramaOverlay.unbind('hideEnd', hideFunction, self, true); self.resumePlayers(playersPaused, true); if(stopAudios) { self.resumeGlobalAudios(); } }; var setCloseButtonPosition = function() { var right = 10; var top = 10; closeButton.set('right', right); closeButton.set('top', top); }; this.MainViewer.set('toolTipEnabled', false); var closeButton = this.closeButtonPopupPanorama; if(closeButtonProperties){ for(var key in closeButtonProperties){ closeButton.set(key, closeButtonProperties[key]); } } var playersPaused = this.pauseCurrentPlayers(true); if(stopAudios) { this.pauseGlobalAudios(); } popupPanoramaOverlay.bind('end', endFunction, this, true); popupPanoramaOverlay.bind('showEnd', showEndFunction, this, true); popupPanoramaOverlay.bind('hideEnd', hideFunction, this, true); popupPanoramaOverlay.set('visible', true); },
  "playGlobalAudio": function(audio, endCallback){  var endFunction = function(){ audio.unbind('end', endFunction, this); this.stopGlobalAudio(audio); if(endCallback) endCallback(); }; audio = this.getGlobalAudio(audio); var audios = window.currentGlobalAudios; if(!audios){ audios = window.currentGlobalAudios = {}; } audios[audio.get('id')] = audio; if(audio.get('state') == 'playing'){ return audio; } if(!audio.get('loop')){ audio.bind('end', endFunction, this); } audio.play(); return audio; },
  "showWindow": function(w, autoCloseMilliSeconds, containsAudio){  if(w.get('visible') == true){ return; } var closeFunction = function(){ clearAutoClose(); this.resumePlayers(playersPaused, !containsAudio); w.unbind('close', closeFunction, this); }; var clearAutoClose = function(){ w.unbind('click', clearAutoClose, this); if(timeoutID != undefined){ clearTimeout(timeoutID); } }; var timeoutID = undefined; if(autoCloseMilliSeconds){ var autoCloseFunction = function(){ w.hide(); }; w.bind('click', clearAutoClose, this); timeoutID = setTimeout(autoCloseFunction, autoCloseMilliSeconds); } var playersPaused = this.pauseCurrentPlayers(!containsAudio); w.bind('close', closeFunction, this); w.show(this, true); },
  "changePlayListWithSameSpot": function(playList, newIndex){  var currentIndex = playList.get('selectedIndex'); if (currentIndex >= 0 && newIndex >= 0 && currentIndex != newIndex) { var currentItem = playList.get('items')[currentIndex]; var newItem = playList.get('items')[newIndex]; var currentPlayer = currentItem.get('player'); var newPlayer = newItem.get('player'); if ((currentPlayer.get('class') == 'PanoramaPlayer' || currentPlayer.get('class') == 'Video360Player') && (newPlayer.get('class') == 'PanoramaPlayer' || newPlayer.get('class') == 'Video360Player')) { var newCamera = this.cloneCamera(newItem.get('camera')); this.setCameraSameSpotAsMedia(newCamera, currentItem.get('media')); this.startPanoramaWithCamera(newItem.get('media'), newCamera); } } },
  "showPopupImage": function(image, toggleImage, customWidth, customHeight, showEffect, hideEffect, closeButtonProperties, autoCloseMilliSeconds, audio, stopBackgroundAudio, loadedCallback, hideCallback){  var self = this; var closed = false; var playerClickFunction = function() { zoomImage.unbind('loaded', loadedFunction, self); hideFunction(); }; var clearAutoClose = function(){ zoomImage.unbind('click', clearAutoClose, this); if(timeoutID != undefined){ clearTimeout(timeoutID); } }; var resizeFunction = function(){ setTimeout(setCloseButtonPosition, 0); }; var loadedFunction = function(){ self.unbind('click', playerClickFunction, self); veil.set('visible', true); setCloseButtonPosition(); closeButton.set('visible', true); zoomImage.unbind('loaded', loadedFunction, this); zoomImage.bind('userInteractionStart', userInteractionStartFunction, this); zoomImage.bind('userInteractionEnd', userInteractionEndFunction, this); zoomImage.bind('resize', resizeFunction, this); timeoutID = setTimeout(timeoutFunction, 200); }; var timeoutFunction = function(){ timeoutID = undefined; if(autoCloseMilliSeconds){ var autoCloseFunction = function(){ hideFunction(); }; zoomImage.bind('click', clearAutoClose, this); timeoutID = setTimeout(autoCloseFunction, autoCloseMilliSeconds); } zoomImage.bind('backgroundClick', hideFunction, this); if(toggleImage) { zoomImage.bind('click', toggleFunction, this); zoomImage.set('imageCursor', 'hand'); } closeButton.bind('click', hideFunction, this); if(loadedCallback) loadedCallback(); }; var hideFunction = function() { self.MainViewer.set('toolTipEnabled', true); closed = true; if(timeoutID) clearTimeout(timeoutID); if (timeoutUserInteractionID) clearTimeout(timeoutUserInteractionID); if(autoCloseMilliSeconds) clearAutoClose(); if(hideCallback) hideCallback(); zoomImage.set('visible', false); if(hideEffect && hideEffect.get('duration') > 0){ hideEffect.bind('end', endEffectFunction, this); } else{ zoomImage.set('image', null); } closeButton.set('visible', false); veil.set('visible', false); self.unbind('click', playerClickFunction, self); zoomImage.unbind('backgroundClick', hideFunction, this); zoomImage.unbind('userInteractionStart', userInteractionStartFunction, this); zoomImage.unbind('userInteractionEnd', userInteractionEndFunction, this, true); zoomImage.unbind('resize', resizeFunction, this); if(toggleImage) { zoomImage.unbind('click', toggleFunction, this); zoomImage.set('cursor', 'default'); } closeButton.unbind('click', hideFunction, this); self.resumePlayers(playersPaused, audio == null || stopBackgroundAudio); if(audio){ if(stopBackgroundAudio){ self.resumeGlobalAudios(); } self.stopGlobalAudio(audio); } }; var endEffectFunction = function() { zoomImage.set('image', null); hideEffect.unbind('end', endEffectFunction, this); }; var toggleFunction = function() { zoomImage.set('image', isToggleVisible() ? image : toggleImage); }; var isToggleVisible = function() { return zoomImage.get('image') == toggleImage; }; var setCloseButtonPosition = function() { var right = zoomImage.get('actualWidth') - zoomImage.get('imageLeft') - zoomImage.get('imageWidth') + 10; var top = zoomImage.get('imageTop') + 10; if(right < 10) right = 10; if(top < 10) top = 10; closeButton.set('right', right); closeButton.set('top', top); }; var userInteractionStartFunction = function() { if(timeoutUserInteractionID){ clearTimeout(timeoutUserInteractionID); timeoutUserInteractionID = undefined; } else{ closeButton.set('visible', false); } }; var userInteractionEndFunction = function() { if(!closed){ timeoutUserInteractionID = setTimeout(userInteractionTimeoutFunction, 300); } }; var userInteractionTimeoutFunction = function() { timeoutUserInteractionID = undefined; closeButton.set('visible', true); setCloseButtonPosition(); }; this.MainViewer.set('toolTipEnabled', false); var veil = this.veilPopupPanorama; var zoomImage = this.zoomImagePopupPanorama; var closeButton = this.closeButtonPopupPanorama; if(closeButtonProperties){ for(var key in closeButtonProperties){ closeButton.set(key, closeButtonProperties[key]); } } var playersPaused = this.pauseCurrentPlayers(audio == null || !stopBackgroundAudio); if(audio){ if(stopBackgroundAudio){ this.pauseGlobalAudios(); } this.playGlobalAudio(audio); } var timeoutID = undefined; var timeoutUserInteractionID = undefined; zoomImage.bind('loaded', loadedFunction, this); setTimeout(function(){ self.bind('click', playerClickFunction, self, false); }, 0); zoomImage.set('image', image); zoomImage.set('customWidth', customWidth); zoomImage.set('customHeight', customHeight); zoomImage.set('showEffect', showEffect); zoomImage.set('hideEffect', hideEffect); zoomImage.set('visible', true); return zoomImage; },
  "setMainMediaByName": function(name){  var items = this.mainPlayList.get('items'); for(var i = 0; i<items.length; ++i){ var item = items[i]; if(item.get('media').get('label') == name) { this.mainPlayList.set('selectedIndex', i); return item; } } },
  "pauseGlobalAudios": function(caller, exclude){  if (window.pauseGlobalAudiosState == undefined) window.pauseGlobalAudiosState = {}; if (window.pauseGlobalAudiosList == undefined) window.pauseGlobalAudiosList = []; if (caller in window.pauseGlobalAudiosState) { return; } var audios = this.getByClassName('Audio').concat(this.getByClassName('VideoPanoramaOverlay')); if (window.currentGlobalAudios != undefined) audios = audios.concat(Object.values(window.currentGlobalAudios)); var audiosPaused = []; var values = Object.values(window.pauseGlobalAudiosState); for (var i = 0, count = values.length; i<count; ++i) { var objAudios = values[i]; for (var j = 0; j<objAudios.length; ++j) { var a = objAudios[j]; if(audiosPaused.indexOf(a) == -1) audiosPaused.push(a); } } window.pauseGlobalAudiosState[caller] = audiosPaused; for (var i = 0, count = audios.length; i < count; ++i) { var a = audios[i]; if (a.get('state') == 'playing' && (exclude == undefined || exclude.indexOf(a) == -1)) { a.pause(); audiosPaused.push(a); } } },
  "getMediaByName": function(name){  var list = this.getByClassName('Media'); for(var i = 0, count = list.length; i<count; ++i){ var media = list[i]; if((media.get('class') == 'Audio' && media.get('data').label == name) || media.get('label') == name){ return media; } } return undefined; },
  "setMapLocation": function(panoramaPlayListItem, mapPlayer){  var resetFunction = function(){ panoramaPlayListItem.unbind('stop', resetFunction, this); player.set('mapPlayer', null); }; panoramaPlayListItem.bind('stop', resetFunction, this); var player = panoramaPlayListItem.get('player'); player.set('mapPlayer', mapPlayer); },
  "setMediaBehaviour": function(playList, index, mediaDispatcher){  var self = this; var stateChangeFunction = function(event){ if(event.data.state == 'stopped'){ dispose.call(this, true); } }; var onBeginFunction = function() { item.unbind('begin', onBeginFunction, self); var media = item.get('media'); if(media.get('class') != 'Panorama' || (media.get('camera') != undefined && media.get('camera').get('initialSequence') != undefined)){ player.bind('stateChange', stateChangeFunction, self); } }; var changeFunction = function(){ var index = playListDispatcher.get('selectedIndex'); if(index != -1){ indexDispatcher = index; dispose.call(this, false); } }; var disposeCallback = function(){ dispose.call(this, false); }; var dispose = function(forceDispose){ if(!playListDispatcher) return; var media = item.get('media'); if((media.get('class') == 'Video360' || media.get('class') == 'Video') && media.get('loop') == true && !forceDispose) return; playList.set('selectedIndex', -1); if(panoramaSequence && panoramaSequenceIndex != -1){ if(panoramaSequence) { if(panoramaSequenceIndex > 0 && panoramaSequence.get('movements')[panoramaSequenceIndex-1].get('class') == 'TargetPanoramaCameraMovement'){ var initialPosition = camera.get('initialPosition'); var oldYaw = initialPosition.get('yaw'); var oldPitch = initialPosition.get('pitch'); var oldHfov = initialPosition.get('hfov'); var previousMovement = panoramaSequence.get('movements')[panoramaSequenceIndex-1]; initialPosition.set('yaw', previousMovement.get('targetYaw')); initialPosition.set('pitch', previousMovement.get('targetPitch')); initialPosition.set('hfov', previousMovement.get('targetHfov')); var restoreInitialPositionFunction = function(event){ initialPosition.set('yaw', oldYaw); initialPosition.set('pitch', oldPitch); initialPosition.set('hfov', oldHfov); itemDispatcher.unbind('end', restoreInitialPositionFunction, this); }; itemDispatcher.bind('end', restoreInitialPositionFunction, this); } panoramaSequence.set('movementIndex', panoramaSequenceIndex); } } if(player){ item.unbind('begin', onBeginFunction, this); player.unbind('stateChange', stateChangeFunction, this); for(var i = 0; i<buttons.length; ++i) { buttons[i].unbind('click', disposeCallback, this); } } if(sameViewerArea){ var currentMedia = this.getMediaFromPlayer(player); if(currentMedia == undefined || currentMedia == item.get('media')){ playListDispatcher.set('selectedIndex', indexDispatcher); } if(playList != playListDispatcher) playListDispatcher.unbind('change', changeFunction, this); } else{ viewerArea.set('visible', viewerVisibility); } playListDispatcher = undefined; }; var mediaDispatcherByParam = mediaDispatcher != undefined; if(!mediaDispatcher){ var currentIndex = playList.get('selectedIndex'); var currentPlayer = (currentIndex != -1) ? playList.get('items')[playList.get('selectedIndex')].get('player') : this.getActivePlayerWithViewer(this.MainViewer); if(currentPlayer) { mediaDispatcher = this.getMediaFromPlayer(currentPlayer); } } var playListDispatcher = mediaDispatcher ? this.getPlayListWithMedia(mediaDispatcher, true) : undefined; if(!playListDispatcher){ playList.set('selectedIndex', index); return; } var indexDispatcher = playListDispatcher.get('selectedIndex'); if(playList.get('selectedIndex') == index || indexDispatcher == -1){ return; } var item = playList.get('items')[index]; var itemDispatcher = playListDispatcher.get('items')[indexDispatcher]; var player = item.get('player'); var viewerArea = player.get('viewerArea'); var viewerVisibility = viewerArea.get('visible'); var sameViewerArea = viewerArea == itemDispatcher.get('player').get('viewerArea'); if(sameViewerArea){ if(playList != playListDispatcher){ playListDispatcher.set('selectedIndex', -1); playListDispatcher.bind('change', changeFunction, this); } } else{ viewerArea.set('visible', true); } var panoramaSequenceIndex = -1; var panoramaSequence = undefined; var camera = itemDispatcher.get('camera'); if(camera){ panoramaSequence = camera.get('initialSequence'); if(panoramaSequence) { panoramaSequenceIndex = panoramaSequence.get('movementIndex'); } } playList.set('selectedIndex', index); var buttons = []; var addButtons = function(property){ var value = player.get(property); if(value == undefined) return; if(Array.isArray(value)) buttons = buttons.concat(value); else buttons.push(value); }; addButtons('buttonStop'); for(var i = 0; i<buttons.length; ++i) { buttons[i].bind('click', disposeCallback, this); } if(player != itemDispatcher.get('player') || !mediaDispatcherByParam){ item.bind('begin', onBeginFunction, self); } this.executeFunctionWhenChange(playList, index, disposeCallback); },
  "startPanoramaWithCamera": function(media, camera){  if(window.currentPanoramasWithCameraChanged != undefined && window.currentPanoramasWithCameraChanged.indexOf(media) != -1){ return; } var playLists = this.getByClassName('PlayList'); if(playLists.length == 0) return; var restoreItems = []; for(var i = 0, count = playLists.length; i<count; ++i){ var playList = playLists[i]; var items = playList.get('items'); for(var j = 0, countJ = items.length; j<countJ; ++j){ var item = items[j]; if(item.get('media') == media && (item.get('class') == 'PanoramaPlayListItem' || item.get('class') == 'Video360PlayListItem')){ restoreItems.push({camera: item.get('camera'), item: item}); item.set('camera', camera); } } } if(restoreItems.length > 0) { if(window.currentPanoramasWithCameraChanged == undefined) { window.currentPanoramasWithCameraChanged = [media]; } else { window.currentPanoramasWithCameraChanged.push(media); } var restoreCameraOnStop = function(){ var index = window.currentPanoramasWithCameraChanged.indexOf(media); if(index != -1) { window.currentPanoramasWithCameraChanged.splice(index, 1); } for (var i = 0; i < restoreItems.length; i++) { restoreItems[i].item.set('camera', restoreItems[i].camera); restoreItems[i].item.unbind('stop', restoreCameraOnStop, this); } }; for (var i = 0; i < restoreItems.length; i++) { restoreItems[i].item.bind('stop', restoreCameraOnStop, this); } } },
  "isCardboardViewMode": function(){  var players = this.getByClassName('PanoramaPlayer'); return players.length > 0 && players[0].get('viewMode') == 'cardboard'; },
  "setPanoramaCameraWithCurrentSpot": function(playListItem){  var currentPlayer = this.getActivePlayerWithViewer(this.MainViewer); if(currentPlayer == undefined){ return; } var playerClass = currentPlayer.get('class'); if(playerClass != 'PanoramaPlayer' && playerClass != 'Video360Player'){ return; } var fromMedia = currentPlayer.get('panorama'); if(fromMedia == undefined) { fromMedia = currentPlayer.get('video'); } var panorama = playListItem.get('media'); var newCamera = this.cloneCamera(playListItem.get('camera')); this.setCameraSameSpotAsMedia(newCamera, fromMedia); this.startPanoramaWithCamera(panorama, newCamera); },
  "getCurrentPlayerWithMedia": function(media){  var playerClass = undefined; var mediaPropertyName = undefined; switch(media.get('class')) { case 'Panorama': case 'LivePanorama': case 'HDRPanorama': playerClass = 'PanoramaPlayer'; mediaPropertyName = 'panorama'; break; case 'Video360': playerClass = 'PanoramaPlayer'; mediaPropertyName = 'video'; break; case 'PhotoAlbum': playerClass = 'PhotoAlbumPlayer'; mediaPropertyName = 'photoAlbum'; break; case 'Map': playerClass = 'MapPlayer'; mediaPropertyName = 'map'; break; case 'Video': playerClass = 'VideoPlayer'; mediaPropertyName = 'video'; break; }; if(playerClass != undefined) { var players = this.getByClassName(playerClass); for(var i = 0; i<players.length; ++i){ var player = players[i]; if(player.get(mediaPropertyName) == media) { return player; } } } else { return undefined; } },
  "setMainMediaByIndex": function(index){  var item = undefined; if(index >= 0 && index < this.mainPlayList.get('items').length){ this.mainPlayList.set('selectedIndex', index); item = this.mainPlayList.get('items')[index]; } return item; },
  "openLink": function(url, name){  if(url == location.href) { return; } var isElectron = (window && window.process && window.process.versions && window.process.versions['electron']) || (navigator && navigator.userAgent && navigator.userAgent.indexOf('Electron') >= 0); if (name == '_blank' && isElectron) { if (url.startsWith('/')) { var r = window.location.href.split('/'); r.pop(); url = r.join('/') + url; } var extension = url.split('.').pop().toLowerCase(); if(extension != 'pdf' || url.startsWith('file://')) { var shell = window.require('electron').shell; shell.openExternal(url); } else { window.open(url, name); } } else if(isElectron && (name == '_top' || name == '_self')) { window.location = url; } else { var newWindow = window.open(url, name); newWindow.focus(); } }
 },
 "buttonToggleFullscreen": "this.IconButton_995D995F_88CD_80C1_41D2_FA2933E02AEA",
 "scrollBarColor": "#000000",
 "data": {
  "name": "Player460"
 },
 "mouseWheelEnabled": true,
 "shadow": false,
 "downloadEnabled": false,
 "defaultVRPointer": "laser",
 "gap": 10,
 "buttonToggleMute": "this.IconButton_995DF95F_88CD_80C1_41BA_9B28D2BDED48"
};

    
    function HistoryData(playList) {
        this.playList = playList;
        this.list = [];
        this.pointer = -1;
    }

    HistoryData.prototype.add = function(index){
        if(this.pointer < this.list.length && this.list[this.pointer] == index) {
            return;
        }
        ++this.pointer;
        this.list.splice(this.pointer, this.list.length - this.pointer, index);
    };

    HistoryData.prototype.back = function(){
        if(!this.canBack()) return;
        this.playList.set('selectedIndex', this.list[--this.pointer]);
    };

    HistoryData.prototype.forward = function(){
        if(!this.canForward()) return;
        this.playList.set('selectedIndex', this.list[++this.pointer]);
    };

    HistoryData.prototype.canBack = function(){
        return this.pointer > 0;
    };

    HistoryData.prototype.canForward = function(){
        return this.pointer >= 0 && this.pointer < this.list.length-1;
    };
    //

    if(script.data == undefined)
        script.data = {};
    script.data["history"] = {};    //playListID -> HistoryData

    TDV.PlayerAPI.defineScript(script);
})();
