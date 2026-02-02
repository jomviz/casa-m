var APP_DATA = {
  "scenes": [
    {
      "id": "0-ingreso",
      "name": "Ingreso",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "yaw": -0.0837045661670821,
        "pitch": -0.017510160855517043,
        "fov": 1.3237681912121593
      },
      "linkHotspots": [
        {
          "yaw": 0.020616750242487214,
          "pitch": 0.2033046536256542,
          "rotation": 0,
          "target": "1-acceso"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "1-acceso",
      "name": "Acceso",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": 0.3292592807611623,
          "pitch": 0.3327866697003863,
          "rotation": 0,
          "target": "2-cocina-comedor"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "2-cocina-comedor",
      "name": "Cocina comedor",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": 0.1976890410431693,
          "pitch": 0.2597210669387984,
          "rotation": 0,
          "target": "0-ingreso"
        },
        {
          "yaw": 0.6114439312275284,
          "pitch": 0.1859600880270964,
          "rotation": 0,
          "target": "4-dormitorio2"
        },
        {
          "yaw": -3.0283522357239505,
          "pitch": 0.5902314603128236,
          "rotation": 0,
          "target": "3-galera"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "3-galera",
      "name": "Galería",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -0.02650477167583709,
          "pitch": 0.24248200108453943,
          "rotation": 0,
          "target": "2-cocina-comedor"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "4-dormitorio2",
      "name": "Dormitorio2",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [],
      "infoHotspots": []
    }
  ],
  "name": "Casa M",
  "settings": {
    "mouseViewMode": "drag",
    "autorotateEnabled": true,
    "fullscreenButton": true,
    "viewControlButtons": true
  }
};
