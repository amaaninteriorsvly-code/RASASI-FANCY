var APP_DATA = {
  "scenes": [
    {
      "id": "0-scene-1",
      "name": "Scene 1",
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
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": 1.7456068735972723,
        "pitch": -0.004724794186207859,
        "fov": 1.3365071038314758
      },
      "linkHotspots": [
        {
          "yaw": 0.14117249511815189,
          "pitch": 0.3145702106073145,
          "rotation": 0,
          "target": "1-scene-2"
        },
        {
          "yaw": 0.14334765394996474,
          "pitch": 0.13111138809310852,
          "rotation": 0,
          "target": "2-scene-3"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "1-scene-2",
      "name": "Scene 2",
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
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": 1.721161988588519,
        "pitch": -0.011278540960603323,
        "fov": 1.3365071038314758
      },
      "linkHotspots": [
        {
          "yaw": 0.11715184588074834,
          "pitch": 0.23799149677839537,
          "rotation": 0,
          "target": "2-scene-3"
        },
        {
          "yaw": -2.9133376905124138,
          "pitch": 0.3823278135154773,
          "rotation": 0,
          "target": "0-scene-1"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "2-scene-3",
      "name": "Scene 3",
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
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": 1.8534193787276045,
        "pitch": 0.006228571305731734,
        "fov": 1.3365071038314758
      },
      "linkHotspots": [
        {
          "yaw": -2.906738775386538,
          "pitch": 0.5834190996005688,
          "rotation": 0,
          "target": "1-scene-2"
        },
        {
          "yaw": -2.8785279044880454,
          "pitch": 0.2068441770360323,
          "rotation": 0,
          "target": "0-scene-1"
        }
      ],
      "infoHotspots": []
    }
  ],
  "name": "RASASI",
  "settings": {
    "mouseViewMode": "drag",
    "autorotateEnabled": false,
    "fullscreenButton": false,
    "viewControlButtons": false
  }
};
