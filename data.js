var APP_DATA = {
  "scenes": [
    {
      "id": "0-casa-m",
      "name": "Casa M",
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
          "yaw": 0.18753250116493447,
          "pitch": 0.2576952493844793,
          "rotation": 0,
          "target": "1-hall"
        },
        {
          "yaw": 0.9815332393378302,
          "pitch": 0.3389294561974374,
          "rotation": 0,
          "target": "6-sum-garage"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "1-hall",
      "name": "Hall",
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
          "yaw": 0.3862783712320237,
          "pitch": 0.40319731090912114,
          "rotation": 0,
          "target": "2-estar-comedor"
        },
        {
          "yaw": -2.090530494100328,
          "pitch": 0.4607912317367724,
          "rotation": 0,
          "target": "1-hall"
        },
        {
          "yaw": 2.2161571683640027,
          "pitch": 0.7520277863778144,
          "rotation": 0,
          "target": "6-sum-garage"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "2-estar-comedor",
      "name": "Estar Comedor",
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
          "yaw": 0.634751430019957,
          "pitch": 0.27070112090979137,
          "rotation": 0,
          "target": "1-hall"
        },
        {
          "yaw": -2.1264716354500823,
          "pitch": 0.4557581841211089,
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
          "yaw": 0.13757194665691763,
          "pitch": 0.4027204950895147,
          "rotation": 0,
          "target": "2-estar-comedor"
        },
        {
          "yaw": 1.370309461938433,
          "pitch": 0.4472669366292106,
          "rotation": 0,
          "target": "4-dormi1"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "4-dormi1",
      "name": "Dormi1",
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
          "yaw": -0.624655789016284,
          "pitch": 0.1235741312965537,
          "rotation": 0,
          "target": "5-dormi2"
        },
        {
          "yaw": 2.4410439860862,
          "pitch": 0.29196248270371683,
          "rotation": 0,
          "target": "3-galera"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "5-dormi2",
      "name": "Dormi2",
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
          "yaw": 2.4335771978150644,
          "pitch": 0.13858468989518435,
          "rotation": 0,
          "target": "4-dormi1"
        },
        {
          "yaw": -1.369813298564896,
          "pitch": 0.04109339623274266,
          "rotation": 0,
          "target": "0-casa-m"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "6-sum-garage",
      "name": "SUM Garage",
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
          "yaw": 2.5116803283948315,
          "pitch": 0.508464295022204,
          "rotation": 0,
          "target": "1-hall"
        }
      ],
      "infoHotspots": []
    }
  ],
  "name": "Casa M",
  "settings": {
    "mouseViewMode": "drag",
    "autorotateEnabled": true,
    "fullscreenButton": true,
    "viewControlButtons": false
  }
};
