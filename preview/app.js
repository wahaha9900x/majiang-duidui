"use strict";
(() => {
  var __defProp = Object.defineProperty;
  var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
  var __publicField = (obj, key, value) => __defNormalProp(obj, typeof key !== "symbol" ? key + "" : key, value);

  // assets/scripts/data/levels.ts
  var LEVELS = [
    {
      "id": 1,
      "title": "\u521D\u8BC6",
      "blurb": "\u5165\u95E8 \xB7 16\u5F20 \xB7 2\u5C42",
      "tiles": [
        {
          "id": 0,
          "c": 0,
          "r": 0,
          "layer": 0
        },
        {
          "id": 1,
          "c": 2,
          "r": 0,
          "layer": 0
        },
        {
          "id": 2,
          "c": 4,
          "r": 0,
          "layer": 0
        },
        {
          "id": 3,
          "c": 6,
          "r": 0,
          "layer": 0
        },
        {
          "id": 4,
          "c": 0,
          "r": 2,
          "layer": 0
        },
        {
          "id": 5,
          "c": 2,
          "r": 2,
          "layer": 0
        },
        {
          "id": 6,
          "c": 4,
          "r": 2,
          "layer": 0
        },
        {
          "id": 7,
          "c": 6,
          "r": 2,
          "layer": 0
        },
        {
          "id": 8,
          "c": 0,
          "r": 4,
          "layer": 0
        },
        {
          "id": 9,
          "c": 2,
          "r": 4,
          "layer": 0
        },
        {
          "id": 10,
          "c": 4,
          "r": 4,
          "layer": 0
        },
        {
          "id": 11,
          "c": 6,
          "r": 4,
          "layer": 0
        },
        {
          "id": 12,
          "c": 1,
          "r": 1,
          "layer": 1
        },
        {
          "id": 13,
          "c": 3,
          "r": 1,
          "layer": 1
        },
        {
          "id": 14,
          "c": 1,
          "r": 3,
          "layer": 1
        },
        {
          "id": 15,
          "c": 3,
          "r": 3,
          "layer": 1
        }
      ],
      "types": [
        "tong1",
        "tong2",
        "wan2",
        "wan2",
        "wan2",
        "wan2",
        "wan2",
        "wan1",
        "tong1",
        "wan1",
        "tong2",
        "wan2",
        "wan2",
        "wan2",
        "tong1",
        "tong1"
      ],
      "solution": [
        3,
        15,
        12,
        0,
        14,
        8,
        11,
        13,
        1,
        10,
        7,
        9,
        6,
        2,
        5,
        4
      ],
      "maxPool": 2
    },
    {
      "id": 2,
      "title": "\u6210\u53CC",
      "blurb": "\u8F7B\u677E \xB7 24\u5F20 \xB7 2\u5C42",
      "tiles": [
        {
          "id": 0,
          "c": 0,
          "r": 0,
          "layer": 0
        },
        {
          "id": 1,
          "c": 2,
          "r": 0,
          "layer": 0
        },
        {
          "id": 2,
          "c": 4,
          "r": 0,
          "layer": 0
        },
        {
          "id": 3,
          "c": 6,
          "r": 0,
          "layer": 0
        },
        {
          "id": 4,
          "c": 8,
          "r": 0,
          "layer": 0
        },
        {
          "id": 5,
          "c": 0,
          "r": 2,
          "layer": 0
        },
        {
          "id": 6,
          "c": 2,
          "r": 2,
          "layer": 0
        },
        {
          "id": 7,
          "c": 4,
          "r": 2,
          "layer": 0
        },
        {
          "id": 8,
          "c": 6,
          "r": 2,
          "layer": 0
        },
        {
          "id": 9,
          "c": 8,
          "r": 2,
          "layer": 0
        },
        {
          "id": 10,
          "c": 0,
          "r": 4,
          "layer": 0
        },
        {
          "id": 11,
          "c": 2,
          "r": 4,
          "layer": 0
        },
        {
          "id": 12,
          "c": 4,
          "r": 4,
          "layer": 0
        },
        {
          "id": 13,
          "c": 6,
          "r": 4,
          "layer": 0
        },
        {
          "id": 14,
          "c": 8,
          "r": 4,
          "layer": 0
        },
        {
          "id": 15,
          "c": 1,
          "r": 1,
          "layer": 1
        },
        {
          "id": 16,
          "c": 3,
          "r": 1,
          "layer": 1
        },
        {
          "id": 17,
          "c": 5,
          "r": 1,
          "layer": 1
        },
        {
          "id": 18,
          "c": 1,
          "r": 3,
          "layer": 1
        },
        {
          "id": 19,
          "c": 3,
          "r": 3,
          "layer": 1
        },
        {
          "id": 20,
          "c": 5,
          "r": 3,
          "layer": 1
        },
        {
          "id": 21,
          "c": 1,
          "r": 5,
          "layer": 1
        },
        {
          "id": 22,
          "c": 3,
          "r": 5,
          "layer": 1
        },
        {
          "id": 23,
          "c": 5,
          "r": 5,
          "layer": 1
        }
      ],
      "types": [
        "tong2",
        "tong2",
        "tong2",
        "tong3",
        "tong3",
        "wan3",
        "tong1",
        "wan2",
        "tong2",
        "tong1",
        "wan2",
        "wan1",
        "wan1",
        "tong3",
        "tong1",
        "tong2",
        "tong3",
        "tong1",
        "wan3",
        "tong1",
        "tong3",
        "tong1",
        "tong2",
        "tong3"
      ],
      "solution": [
        9,
        21,
        17,
        14,
        4,
        20,
        15,
        0,
        22,
        8,
        23,
        3,
        16,
        13,
        2,
        1,
        18,
        5,
        19,
        12,
        6,
        10,
        11,
        7
      ],
      "maxPool": 2
    },
    {
      "id": 3,
      "title": "\u53E0\u4E09",
      "blurb": "\u8F7B\u677E \xB7 32\u5F20 \xB7 3\u5C42",
      "tiles": [
        {
          "id": 0,
          "c": 0,
          "r": 0,
          "layer": 0
        },
        {
          "id": 1,
          "c": 2,
          "r": 0,
          "layer": 0
        },
        {
          "id": 2,
          "c": 4,
          "r": 0,
          "layer": 0
        },
        {
          "id": 3,
          "c": 6,
          "r": 0,
          "layer": 0
        },
        {
          "id": 4,
          "c": 8,
          "r": 0,
          "layer": 0
        },
        {
          "id": 5,
          "c": 0,
          "r": 2,
          "layer": 0
        },
        {
          "id": 6,
          "c": 2,
          "r": 2,
          "layer": 0
        },
        {
          "id": 7,
          "c": 4,
          "r": 2,
          "layer": 0
        },
        {
          "id": 8,
          "c": 6,
          "r": 2,
          "layer": 0
        },
        {
          "id": 9,
          "c": 8,
          "r": 2,
          "layer": 0
        },
        {
          "id": 10,
          "c": 0,
          "r": 4,
          "layer": 0
        },
        {
          "id": 11,
          "c": 2,
          "r": 4,
          "layer": 0
        },
        {
          "id": 12,
          "c": 4,
          "r": 4,
          "layer": 0
        },
        {
          "id": 13,
          "c": 6,
          "r": 4,
          "layer": 0
        },
        {
          "id": 14,
          "c": 8,
          "r": 4,
          "layer": 0
        },
        {
          "id": 15,
          "c": 0,
          "r": 6,
          "layer": 0
        },
        {
          "id": 16,
          "c": 2,
          "r": 6,
          "layer": 0
        },
        {
          "id": 17,
          "c": 4,
          "r": 6,
          "layer": 0
        },
        {
          "id": 18,
          "c": 6,
          "r": 6,
          "layer": 0
        },
        {
          "id": 19,
          "c": 8,
          "r": 6,
          "layer": 0
        },
        {
          "id": 20,
          "c": 1,
          "r": 1,
          "layer": 1
        },
        {
          "id": 21,
          "c": 3,
          "r": 1,
          "layer": 1
        },
        {
          "id": 22,
          "c": 5,
          "r": 1,
          "layer": 1
        },
        {
          "id": 23,
          "c": 1,
          "r": 3,
          "layer": 1
        },
        {
          "id": 24,
          "c": 3,
          "r": 3,
          "layer": 1
        },
        {
          "id": 25,
          "c": 5,
          "r": 3,
          "layer": 1
        },
        {
          "id": 26,
          "c": 1,
          "r": 5,
          "layer": 1
        },
        {
          "id": 27,
          "c": 3,
          "r": 5,
          "layer": 1
        },
        {
          "id": 28,
          "c": 5,
          "r": 5,
          "layer": 1
        },
        {
          "id": 29,
          "c": 2,
          "r": 3,
          "layer": 2
        },
        {
          "id": 30,
          "c": 4,
          "r": 3,
          "layer": 2
        },
        {
          "id": 31,
          "c": 6,
          "r": 3,
          "layer": 2
        }
      ],
      "types": [
        "zhong",
        "tong2",
        "zhong",
        "zhong",
        "wan2",
        "zhong",
        "tiao2",
        "tiao2",
        "wan1",
        "tiao2",
        "tong5",
        "wan2",
        "tiao2",
        "wan2",
        "tong2",
        "zhong",
        "wan1",
        "tiao2",
        "zhong",
        "wan3",
        "zhong",
        "tong5",
        "zhong",
        "tong5",
        "wan3",
        "tiao2",
        "tong1",
        "tong2",
        "tong1",
        "tong2",
        "tong5",
        "wan2"
      ],
      "solution": [
        31,
        4,
        14,
        29,
        20,
        23,
        21,
        22,
        3,
        28,
        27,
        2,
        1,
        26,
        30,
        10,
        19,
        24,
        25,
        18,
        5,
        9,
        11,
        13,
        6,
        7,
        15,
        17,
        8,
        0,
        12,
        16
      ],
      "maxPool": 3
    },
    {
      "id": 4,
      "title": "\u65B9\u9635",
      "blurb": "\u666E\u901A \xB7 40\u5F20 \xB7 3\u5C42",
      "tiles": [
        {
          "id": 0,
          "c": 0,
          "r": 0,
          "layer": 0
        },
        {
          "id": 1,
          "c": 2,
          "r": 0,
          "layer": 0
        },
        {
          "id": 2,
          "c": 4,
          "r": 0,
          "layer": 0
        },
        {
          "id": 3,
          "c": 6,
          "r": 0,
          "layer": 0
        },
        {
          "id": 4,
          "c": 8,
          "r": 0,
          "layer": 0
        },
        {
          "id": 5,
          "c": 10,
          "r": 0,
          "layer": 0
        },
        {
          "id": 6,
          "c": 0,
          "r": 2,
          "layer": 0
        },
        {
          "id": 7,
          "c": 2,
          "r": 2,
          "layer": 0
        },
        {
          "id": 8,
          "c": 4,
          "r": 2,
          "layer": 0
        },
        {
          "id": 9,
          "c": 6,
          "r": 2,
          "layer": 0
        },
        {
          "id": 10,
          "c": 8,
          "r": 2,
          "layer": 0
        },
        {
          "id": 11,
          "c": 10,
          "r": 2,
          "layer": 0
        },
        {
          "id": 12,
          "c": 0,
          "r": 4,
          "layer": 0
        },
        {
          "id": 13,
          "c": 2,
          "r": 4,
          "layer": 0
        },
        {
          "id": 14,
          "c": 4,
          "r": 4,
          "layer": 0
        },
        {
          "id": 15,
          "c": 6,
          "r": 4,
          "layer": 0
        },
        {
          "id": 16,
          "c": 8,
          "r": 4,
          "layer": 0
        },
        {
          "id": 17,
          "c": 10,
          "r": 4,
          "layer": 0
        },
        {
          "id": 18,
          "c": 0,
          "r": 6,
          "layer": 0
        },
        {
          "id": 19,
          "c": 2,
          "r": 6,
          "layer": 0
        },
        {
          "id": 20,
          "c": 4,
          "r": 6,
          "layer": 0
        },
        {
          "id": 21,
          "c": 6,
          "r": 6,
          "layer": 0
        },
        {
          "id": 22,
          "c": 8,
          "r": 6,
          "layer": 0
        },
        {
          "id": 23,
          "c": 10,
          "r": 6,
          "layer": 0
        },
        {
          "id": 24,
          "c": 1,
          "r": 1,
          "layer": 1
        },
        {
          "id": 25,
          "c": 3,
          "r": 1,
          "layer": 1
        },
        {
          "id": 26,
          "c": 5,
          "r": 1,
          "layer": 1
        },
        {
          "id": 27,
          "c": 7,
          "r": 1,
          "layer": 1
        },
        {
          "id": 28,
          "c": 1,
          "r": 3,
          "layer": 1
        },
        {
          "id": 29,
          "c": 3,
          "r": 3,
          "layer": 1
        },
        {
          "id": 30,
          "c": 5,
          "r": 3,
          "layer": 1
        },
        {
          "id": 31,
          "c": 7,
          "r": 3,
          "layer": 1
        },
        {
          "id": 32,
          "c": 1,
          "r": 5,
          "layer": 1
        },
        {
          "id": 33,
          "c": 3,
          "r": 5,
          "layer": 1
        },
        {
          "id": 34,
          "c": 5,
          "r": 5,
          "layer": 1
        },
        {
          "id": 35,
          "c": 7,
          "r": 5,
          "layer": 1
        },
        {
          "id": 36,
          "c": 3,
          "r": 2,
          "layer": 2
        },
        {
          "id": 37,
          "c": 5,
          "r": 2,
          "layer": 2
        },
        {
          "id": 38,
          "c": 3,
          "r": 4,
          "layer": 2
        },
        {
          "id": 39,
          "c": 5,
          "r": 4,
          "layer": 2
        }
      ],
      "types": [
        "zhong",
        "tiao5",
        "wan1",
        "fa",
        "tiao2",
        "tong3",
        "tong3",
        "tong3",
        "fa",
        "wan1",
        "wan5",
        "tong5",
        "tong3",
        "tong3",
        "tiao2",
        "tiao5",
        "tong3",
        "tong1",
        "wan5",
        "zhong",
        "tong5",
        "tong3",
        "zhong",
        "wan2",
        "zhong",
        "tong5",
        "wan2",
        "tong3",
        "tong1",
        "wan5",
        "tong1",
        "tong1",
        "tong5",
        "wan5",
        "tong3",
        "tong3",
        "wan2",
        "wan2",
        "zhong",
        "zhong"
      ],
      "solution": [
        24,
        38,
        36,
        39,
        37,
        0,
        11,
        32,
        35,
        5,
        27,
        33,
        34,
        18,
        17,
        31,
        23,
        26,
        22,
        19,
        30,
        28,
        16,
        25,
        21,
        15,
        1,
        20,
        10,
        29,
        6,
        4,
        3,
        12,
        7,
        13,
        2,
        9,
        14,
        8
      ],
      "maxPool": 3
    },
    {
      "id": 5,
      "title": "\u53CC\u7FFC",
      "blurb": "\u666E\u901A \xB7 38\u5F20 \xB7 3\u5C42",
      "tiles": [
        {
          "id": 0,
          "c": 0,
          "r": 0,
          "layer": 0
        },
        {
          "id": 1,
          "c": 2,
          "r": 0,
          "layer": 0
        },
        {
          "id": 2,
          "c": 4,
          "r": 0,
          "layer": 0
        },
        {
          "id": 3,
          "c": 6,
          "r": 0,
          "layer": 0
        },
        {
          "id": 4,
          "c": 8,
          "r": 0,
          "layer": 0
        },
        {
          "id": 5,
          "c": 10,
          "r": 0,
          "layer": 0
        },
        {
          "id": 6,
          "c": 0,
          "r": 2,
          "layer": 0
        },
        {
          "id": 7,
          "c": 2,
          "r": 2,
          "layer": 0
        },
        {
          "id": 8,
          "c": 4,
          "r": 2,
          "layer": 0
        },
        {
          "id": 9,
          "c": 6,
          "r": 2,
          "layer": 0
        },
        {
          "id": 10,
          "c": 8,
          "r": 2,
          "layer": 0
        },
        {
          "id": 11,
          "c": 10,
          "r": 2,
          "layer": 0
        },
        {
          "id": 12,
          "c": 0,
          "r": 4,
          "layer": 0
        },
        {
          "id": 13,
          "c": 2,
          "r": 4,
          "layer": 0
        },
        {
          "id": 14,
          "c": 4,
          "r": 4,
          "layer": 0
        },
        {
          "id": 15,
          "c": 6,
          "r": 4,
          "layer": 0
        },
        {
          "id": 16,
          "c": 8,
          "r": 4,
          "layer": 0
        },
        {
          "id": 17,
          "c": 10,
          "r": 4,
          "layer": 0
        },
        {
          "id": 18,
          "c": 1,
          "r": 1,
          "layer": 1
        },
        {
          "id": 19,
          "c": 3,
          "r": 1,
          "layer": 1
        },
        {
          "id": 20,
          "c": 5,
          "r": 1,
          "layer": 1
        },
        {
          "id": 21,
          "c": 7,
          "r": 1,
          "layer": 1
        },
        {
          "id": 22,
          "c": 1,
          "r": 3,
          "layer": 1
        },
        {
          "id": 23,
          "c": 3,
          "r": 3,
          "layer": 1
        },
        {
          "id": 24,
          "c": 5,
          "r": 3,
          "layer": 1
        },
        {
          "id": 25,
          "c": 7,
          "r": 3,
          "layer": 1
        },
        {
          "id": 26,
          "c": 3,
          "r": 1,
          "layer": 2
        },
        {
          "id": 27,
          "c": 5,
          "r": 1,
          "layer": 2
        },
        {
          "id": 28,
          "c": 3,
          "r": 3,
          "layer": 2
        },
        {
          "id": 29,
          "c": 5,
          "r": 3,
          "layer": 2
        },
        {
          "id": 30,
          "c": -2,
          "r": 0,
          "layer": 0
        },
        {
          "id": 31,
          "c": -2,
          "r": 2,
          "layer": 0
        },
        {
          "id": 32,
          "c": -2,
          "r": 4,
          "layer": 0
        },
        {
          "id": 33,
          "c": 12,
          "r": 0,
          "layer": 0
        },
        {
          "id": 34,
          "c": 12,
          "r": 2,
          "layer": 0
        },
        {
          "id": 35,
          "c": 12,
          "r": 4,
          "layer": 0
        },
        {
          "id": 36,
          "c": -1,
          "r": 2,
          "layer": 1
        },
        {
          "id": 37,
          "c": 11,
          "r": 2,
          "layer": 1
        }
      ],
      "types": [
        "tiao5",
        "bai",
        "tiao5",
        "wan9",
        "tiao5",
        "tong1",
        "zhong",
        "wan5",
        "fa",
        "fa",
        "zhong",
        "zhong",
        "wan9",
        "wan2",
        "wan2",
        "zhong",
        "zhong",
        "fa",
        "tong5",
        "tong5",
        "wan9",
        "tiao2",
        "tong1",
        "wan5",
        "bai",
        "tiao2",
        "tong5",
        "tong5",
        "fa",
        "tiao2",
        "tong1",
        "tiao2",
        "wan9",
        "tiao5",
        "tong5",
        "tong1",
        "zhong",
        "tong5"
      ],
      "solution": [
        21,
        25,
        30,
        35,
        37,
        26,
        34,
        28,
        17,
        32,
        27,
        16,
        20,
        36,
        19,
        33,
        29,
        18,
        31,
        0,
        1,
        22,
        2,
        5,
        23,
        4,
        12,
        24,
        6,
        11,
        3,
        7,
        10,
        15,
        13,
        9,
        14,
        8
      ],
      "maxPool": 3
    },
    {
      "id": 6,
      "title": "\u9AD8\u53F0",
      "blurb": "\u8FDB\u9636 \xB7 46\u5F20 \xB7 4\u5C42",
      "tiles": [
        {
          "id": 0,
          "c": 0,
          "r": 0,
          "layer": 0
        },
        {
          "id": 1,
          "c": 2,
          "r": 0,
          "layer": 0
        },
        {
          "id": 2,
          "c": 4,
          "r": 0,
          "layer": 0
        },
        {
          "id": 3,
          "c": 6,
          "r": 0,
          "layer": 0
        },
        {
          "id": 4,
          "c": 8,
          "r": 0,
          "layer": 0
        },
        {
          "id": 5,
          "c": 10,
          "r": 0,
          "layer": 0
        },
        {
          "id": 6,
          "c": 0,
          "r": 2,
          "layer": 0
        },
        {
          "id": 7,
          "c": 2,
          "r": 2,
          "layer": 0
        },
        {
          "id": 8,
          "c": 4,
          "r": 2,
          "layer": 0
        },
        {
          "id": 9,
          "c": 6,
          "r": 2,
          "layer": 0
        },
        {
          "id": 10,
          "c": 8,
          "r": 2,
          "layer": 0
        },
        {
          "id": 11,
          "c": 10,
          "r": 2,
          "layer": 0
        },
        {
          "id": 12,
          "c": 0,
          "r": 4,
          "layer": 0
        },
        {
          "id": 13,
          "c": 2,
          "r": 4,
          "layer": 0
        },
        {
          "id": 14,
          "c": 4,
          "r": 4,
          "layer": 0
        },
        {
          "id": 15,
          "c": 6,
          "r": 4,
          "layer": 0
        },
        {
          "id": 16,
          "c": 8,
          "r": 4,
          "layer": 0
        },
        {
          "id": 17,
          "c": 10,
          "r": 4,
          "layer": 0
        },
        {
          "id": 18,
          "c": 0,
          "r": 6,
          "layer": 0
        },
        {
          "id": 19,
          "c": 2,
          "r": 6,
          "layer": 0
        },
        {
          "id": 20,
          "c": 4,
          "r": 6,
          "layer": 0
        },
        {
          "id": 21,
          "c": 6,
          "r": 6,
          "layer": 0
        },
        {
          "id": 22,
          "c": 8,
          "r": 6,
          "layer": 0
        },
        {
          "id": 23,
          "c": 10,
          "r": 6,
          "layer": 0
        },
        {
          "id": 24,
          "c": 1,
          "r": 1,
          "layer": 1
        },
        {
          "id": 25,
          "c": 3,
          "r": 1,
          "layer": 1
        },
        {
          "id": 26,
          "c": 5,
          "r": 1,
          "layer": 1
        },
        {
          "id": 27,
          "c": 7,
          "r": 1,
          "layer": 1
        },
        {
          "id": 28,
          "c": 1,
          "r": 3,
          "layer": 1
        },
        {
          "id": 29,
          "c": 3,
          "r": 3,
          "layer": 1
        },
        {
          "id": 30,
          "c": 5,
          "r": 3,
          "layer": 1
        },
        {
          "id": 31,
          "c": 7,
          "r": 3,
          "layer": 1
        },
        {
          "id": 32,
          "c": 1,
          "r": 5,
          "layer": 1
        },
        {
          "id": 33,
          "c": 3,
          "r": 5,
          "layer": 1
        },
        {
          "id": 34,
          "c": 5,
          "r": 5,
          "layer": 1
        },
        {
          "id": 35,
          "c": 7,
          "r": 5,
          "layer": 1
        },
        {
          "id": 36,
          "c": 2,
          "r": 2,
          "layer": 2
        },
        {
          "id": 37,
          "c": 4,
          "r": 2,
          "layer": 2
        },
        {
          "id": 38,
          "c": 6,
          "r": 2,
          "layer": 2
        },
        {
          "id": 39,
          "c": 2,
          "r": 4,
          "layer": 2
        },
        {
          "id": 40,
          "c": 4,
          "r": 4,
          "layer": 2
        },
        {
          "id": 41,
          "c": 6,
          "r": 4,
          "layer": 2
        },
        {
          "id": 42,
          "c": 3,
          "r": 2,
          "layer": 3
        },
        {
          "id": 43,
          "c": 5,
          "r": 2,
          "layer": 3
        },
        {
          "id": 44,
          "c": 3,
          "r": 4,
          "layer": 3
        },
        {
          "id": 45,
          "c": 5,
          "r": 4,
          "layer": 3
        }
      ],
      "types": [
        "tiao6",
        "fa",
        "tong5",
        "dong",
        "zhong",
        "tiao1",
        "tiao6",
        "wan7",
        "tong9",
        "dong",
        "tiao3",
        "tiao1",
        "fa",
        "tong9",
        "wan3",
        "tiao3",
        "fa",
        "tong5",
        "tong2",
        "wan3",
        "tong2",
        "fa",
        "wan1",
        "wan1",
        "wan7",
        "fa",
        "zhong",
        "zhong",
        "tong5",
        "tong9",
        "zhong",
        "wan7",
        "wan1",
        "tong5",
        "tong9",
        "wan7",
        "tong5",
        "fa",
        "wan7",
        "zhong",
        "wan1",
        "wan7",
        "zhong",
        "tong5",
        "zhong",
        "zhong"
      ],
      "solution": [
        45,
        11,
        42,
        5,
        36,
        17,
        44,
        39,
        43,
        28,
        23,
        37,
        24,
        25,
        6,
        40,
        0,
        29,
        1,
        41,
        32,
        12,
        35,
        22,
        33,
        7,
        34,
        38,
        26,
        2,
        31,
        27,
        13,
        16,
        21,
        10,
        20,
        18,
        30,
        4,
        19,
        8,
        9,
        3,
        15,
        14
      ],
      "maxPool": 3
    },
    {
      "id": 7,
      "title": "\u6DF1\u53E0",
      "blurb": "\u8FDB\u9636 \xB7 56\u5F20 \xB7 4\u5C42",
      "tiles": [
        {
          "id": 0,
          "c": 0,
          "r": 0,
          "layer": 0
        },
        {
          "id": 1,
          "c": 2,
          "r": 0,
          "layer": 0
        },
        {
          "id": 2,
          "c": 4,
          "r": 0,
          "layer": 0
        },
        {
          "id": 3,
          "c": 6,
          "r": 0,
          "layer": 0
        },
        {
          "id": 4,
          "c": 8,
          "r": 0,
          "layer": 0
        },
        {
          "id": 5,
          "c": 10,
          "r": 0,
          "layer": 0
        },
        {
          "id": 6,
          "c": 12,
          "r": 0,
          "layer": 0
        },
        {
          "id": 7,
          "c": 0,
          "r": 2,
          "layer": 0
        },
        {
          "id": 8,
          "c": 2,
          "r": 2,
          "layer": 0
        },
        {
          "id": 9,
          "c": 4,
          "r": 2,
          "layer": 0
        },
        {
          "id": 10,
          "c": 6,
          "r": 2,
          "layer": 0
        },
        {
          "id": 11,
          "c": 8,
          "r": 2,
          "layer": 0
        },
        {
          "id": 12,
          "c": 10,
          "r": 2,
          "layer": 0
        },
        {
          "id": 13,
          "c": 12,
          "r": 2,
          "layer": 0
        },
        {
          "id": 14,
          "c": 0,
          "r": 4,
          "layer": 0
        },
        {
          "id": 15,
          "c": 2,
          "r": 4,
          "layer": 0
        },
        {
          "id": 16,
          "c": 4,
          "r": 4,
          "layer": 0
        },
        {
          "id": 17,
          "c": 6,
          "r": 4,
          "layer": 0
        },
        {
          "id": 18,
          "c": 8,
          "r": 4,
          "layer": 0
        },
        {
          "id": 19,
          "c": 10,
          "r": 4,
          "layer": 0
        },
        {
          "id": 20,
          "c": 12,
          "r": 4,
          "layer": 0
        },
        {
          "id": 21,
          "c": 0,
          "r": 6,
          "layer": 0
        },
        {
          "id": 22,
          "c": 2,
          "r": 6,
          "layer": 0
        },
        {
          "id": 23,
          "c": 4,
          "r": 6,
          "layer": 0
        },
        {
          "id": 24,
          "c": 6,
          "r": 6,
          "layer": 0
        },
        {
          "id": 25,
          "c": 8,
          "r": 6,
          "layer": 0
        },
        {
          "id": 26,
          "c": 10,
          "r": 6,
          "layer": 0
        },
        {
          "id": 27,
          "c": 12,
          "r": 6,
          "layer": 0
        },
        {
          "id": 28,
          "c": 1,
          "r": 1,
          "layer": 1
        },
        {
          "id": 29,
          "c": 3,
          "r": 1,
          "layer": 1
        },
        {
          "id": 30,
          "c": 5,
          "r": 1,
          "layer": 1
        },
        {
          "id": 31,
          "c": 7,
          "r": 1,
          "layer": 1
        },
        {
          "id": 32,
          "c": 9,
          "r": 1,
          "layer": 1
        },
        {
          "id": 33,
          "c": 1,
          "r": 3,
          "layer": 1
        },
        {
          "id": 34,
          "c": 3,
          "r": 3,
          "layer": 1
        },
        {
          "id": 35,
          "c": 5,
          "r": 3,
          "layer": 1
        },
        {
          "id": 36,
          "c": 7,
          "r": 3,
          "layer": 1
        },
        {
          "id": 37,
          "c": 9,
          "r": 3,
          "layer": 1
        },
        {
          "id": 38,
          "c": 1,
          "r": 5,
          "layer": 1
        },
        {
          "id": 39,
          "c": 3,
          "r": 5,
          "layer": 1
        },
        {
          "id": 40,
          "c": 5,
          "r": 5,
          "layer": 1
        },
        {
          "id": 41,
          "c": 7,
          "r": 5,
          "layer": 1
        },
        {
          "id": 42,
          "c": 9,
          "r": 5,
          "layer": 1
        },
        {
          "id": 43,
          "c": 2,
          "r": 1,
          "layer": 2
        },
        {
          "id": 44,
          "c": 4,
          "r": 1,
          "layer": 2
        },
        {
          "id": 45,
          "c": 6,
          "r": 1,
          "layer": 2
        },
        {
          "id": 46,
          "c": 2,
          "r": 3,
          "layer": 2
        },
        {
          "id": 47,
          "c": 4,
          "r": 3,
          "layer": 2
        },
        {
          "id": 48,
          "c": 6,
          "r": 3,
          "layer": 2
        },
        {
          "id": 49,
          "c": 2,
          "r": 5,
          "layer": 2
        },
        {
          "id": 50,
          "c": 4,
          "r": 5,
          "layer": 2
        },
        {
          "id": 51,
          "c": 6,
          "r": 5,
          "layer": 2
        },
        {
          "id": 52,
          "c": 3,
          "r": 2,
          "layer": 3
        },
        {
          "id": 53,
          "c": 5,
          "r": 2,
          "layer": 3
        },
        {
          "id": 54,
          "c": 3,
          "r": 4,
          "layer": 3
        },
        {
          "id": 55,
          "c": 5,
          "r": 4,
          "layer": 3
        }
      ],
      "types": [
        "zhong",
        "wan1",
        "nan",
        "tong8",
        "tiao8",
        "tong8",
        "wan8",
        "bai",
        "fa",
        "tiao2",
        "bai",
        "wan4",
        "tong8",
        "tiao8",
        "tong4",
        "dong",
        "bai",
        "tong4",
        "nan",
        "tong1",
        "zhong",
        "dong",
        "wan1",
        "tiao2",
        "bai",
        "tiao5",
        "tong1",
        "wan4",
        "bai",
        "wan4",
        "wan4",
        "bai",
        "tiao8",
        "wan4",
        "fa",
        "zhong",
        "fa",
        "bai",
        "tong8",
        "tiao8",
        "tiao5",
        "wan4",
        "bai",
        "nan",
        "nan",
        "bai",
        "nan",
        "wan4",
        "nan",
        "nan",
        "bai",
        "nan",
        "fa",
        "wan8",
        "wan4",
        "zhong"
      ],
      "solution": [
        20,
        6,
        54,
        55,
        37,
        53,
        32,
        27,
        13,
        45,
        48,
        36,
        31,
        49,
        42,
        12,
        11,
        52,
        43,
        47,
        50,
        51,
        19,
        5,
        4,
        26,
        44,
        46,
        33,
        28,
        34,
        41,
        29,
        30,
        40,
        25,
        35,
        39,
        38,
        0,
        1,
        3,
        2,
        18,
        14,
        17,
        16,
        10,
        7,
        8,
        21,
        15,
        9,
        22,
        24,
        23
      ],
      "maxPool": 3
    },
    {
      "id": 8,
      "title": "\u5BC6\u94FA",
      "blurb": "\u56F0\u96BE \xB7 58\u5F20 \xB7 4\u5C42",
      "tiles": [
        {
          "id": 0,
          "c": 0,
          "r": 0,
          "layer": 0
        },
        {
          "id": 1,
          "c": 2,
          "r": 0,
          "layer": 0
        },
        {
          "id": 2,
          "c": 4,
          "r": 0,
          "layer": 0
        },
        {
          "id": 3,
          "c": 6,
          "r": 0,
          "layer": 0
        },
        {
          "id": 4,
          "c": 8,
          "r": 0,
          "layer": 0
        },
        {
          "id": 5,
          "c": 10,
          "r": 0,
          "layer": 0
        },
        {
          "id": 6,
          "c": 0,
          "r": 2,
          "layer": 0
        },
        {
          "id": 7,
          "c": 2,
          "r": 2,
          "layer": 0
        },
        {
          "id": 8,
          "c": 4,
          "r": 2,
          "layer": 0
        },
        {
          "id": 9,
          "c": 6,
          "r": 2,
          "layer": 0
        },
        {
          "id": 10,
          "c": 8,
          "r": 2,
          "layer": 0
        },
        {
          "id": 11,
          "c": 10,
          "r": 2,
          "layer": 0
        },
        {
          "id": 12,
          "c": 0,
          "r": 4,
          "layer": 0
        },
        {
          "id": 13,
          "c": 2,
          "r": 4,
          "layer": 0
        },
        {
          "id": 14,
          "c": 4,
          "r": 4,
          "layer": 0
        },
        {
          "id": 15,
          "c": 6,
          "r": 4,
          "layer": 0
        },
        {
          "id": 16,
          "c": 8,
          "r": 4,
          "layer": 0
        },
        {
          "id": 17,
          "c": 10,
          "r": 4,
          "layer": 0
        },
        {
          "id": 18,
          "c": 0,
          "r": 6,
          "layer": 0
        },
        {
          "id": 19,
          "c": 2,
          "r": 6,
          "layer": 0
        },
        {
          "id": 20,
          "c": 4,
          "r": 6,
          "layer": 0
        },
        {
          "id": 21,
          "c": 6,
          "r": 6,
          "layer": 0
        },
        {
          "id": 22,
          "c": 8,
          "r": 6,
          "layer": 0
        },
        {
          "id": 23,
          "c": 10,
          "r": 6,
          "layer": 0
        },
        {
          "id": 24,
          "c": 0,
          "r": 8,
          "layer": 0
        },
        {
          "id": 25,
          "c": 2,
          "r": 8,
          "layer": 0
        },
        {
          "id": 26,
          "c": 4,
          "r": 8,
          "layer": 0
        },
        {
          "id": 27,
          "c": 6,
          "r": 8,
          "layer": 0
        },
        {
          "id": 28,
          "c": 8,
          "r": 8,
          "layer": 0
        },
        {
          "id": 29,
          "c": 10,
          "r": 8,
          "layer": 0
        },
        {
          "id": 30,
          "c": 1,
          "r": 2,
          "layer": 1
        },
        {
          "id": 31,
          "c": 3,
          "r": 2,
          "layer": 1
        },
        {
          "id": 32,
          "c": 5,
          "r": 2,
          "layer": 1
        },
        {
          "id": 33,
          "c": 7,
          "r": 2,
          "layer": 1
        },
        {
          "id": 34,
          "c": 9,
          "r": 2,
          "layer": 1
        },
        {
          "id": 35,
          "c": 1,
          "r": 4,
          "layer": 1
        },
        {
          "id": 36,
          "c": 3,
          "r": 4,
          "layer": 1
        },
        {
          "id": 37,
          "c": 5,
          "r": 4,
          "layer": 1
        },
        {
          "id": 38,
          "c": 7,
          "r": 4,
          "layer": 1
        },
        {
          "id": 39,
          "c": 9,
          "r": 4,
          "layer": 1
        },
        {
          "id": 40,
          "c": 1,
          "r": 6,
          "layer": 1
        },
        {
          "id": 41,
          "c": 3,
          "r": 6,
          "layer": 1
        },
        {
          "id": 42,
          "c": 5,
          "r": 6,
          "layer": 1
        },
        {
          "id": 43,
          "c": 7,
          "r": 6,
          "layer": 1
        },
        {
          "id": 44,
          "c": 9,
          "r": 6,
          "layer": 1
        },
        {
          "id": 45,
          "c": 2,
          "r": 2,
          "layer": 2
        },
        {
          "id": 46,
          "c": 4,
          "r": 2,
          "layer": 2
        },
        {
          "id": 47,
          "c": 6,
          "r": 2,
          "layer": 2
        },
        {
          "id": 48,
          "c": 2,
          "r": 4,
          "layer": 2
        },
        {
          "id": 49,
          "c": 4,
          "r": 4,
          "layer": 2
        },
        {
          "id": 50,
          "c": 6,
          "r": 4,
          "layer": 2
        },
        {
          "id": 51,
          "c": 2,
          "r": 6,
          "layer": 2
        },
        {
          "id": 52,
          "c": 4,
          "r": 6,
          "layer": 2
        },
        {
          "id": 53,
          "c": 6,
          "r": 6,
          "layer": 2
        },
        {
          "id": 54,
          "c": 3,
          "r": 3,
          "layer": 3
        },
        {
          "id": 55,
          "c": 5,
          "r": 3,
          "layer": 3
        },
        {
          "id": 56,
          "c": 3,
          "r": 5,
          "layer": 3
        },
        {
          "id": 57,
          "c": 5,
          "r": 5,
          "layer": 3
        }
      ],
      "types": [
        "wan5",
        "wan5",
        "xi",
        "tiao4",
        "tiao4",
        "tong2",
        "tiao7",
        "tong6",
        "nan",
        "bei",
        "wan5",
        "bai",
        "tong6",
        "bei",
        "dong",
        "tiao1",
        "tiao4",
        "tong6",
        "bai",
        "nan",
        "tong6",
        "wan5",
        "tiao7",
        "tiao4",
        "fa",
        "wan2",
        "wan5",
        "fa",
        "zhong",
        "tiao4",
        "wan9",
        "tong9",
        "tiao1",
        "fa",
        "wan2",
        "wan5",
        "tong9",
        "tiao4",
        "dong",
        "bei",
        "tong6",
        "tong6",
        "dong",
        "bei",
        "tong6",
        "tong6",
        "tong6",
        "wan9",
        "tiao4",
        "tong6",
        "dong",
        "tiao7",
        "zhong",
        "tiao4",
        "tong2",
        "xi",
        "tiao7",
        "fa"
      ],
      "solution": [
        54,
        0,
        56,
        5,
        51,
        44,
        55,
        1,
        48,
        29,
        4,
        40,
        3,
        24,
        18,
        57,
        23,
        2,
        45,
        53,
        46,
        49,
        39,
        17,
        34,
        25,
        11,
        47,
        30,
        43,
        35,
        26,
        50,
        38,
        6,
        31,
        28,
        52,
        7,
        22,
        37,
        16,
        36,
        27,
        12,
        42,
        13,
        14,
        33,
        41,
        21,
        10,
        15,
        32,
        8,
        19,
        9,
        20
      ],
      "maxPool": 3
    },
    {
      "id": 9,
      "title": "\u4E94\u5C42",
      "blurb": "\u56F0\u96BE \xB7 60\u5F20 \xB7 5\u5C42",
      "tiles": [
        {
          "id": 0,
          "c": 0,
          "r": 0,
          "layer": 0
        },
        {
          "id": 1,
          "c": 2,
          "r": 0,
          "layer": 0
        },
        {
          "id": 2,
          "c": 4,
          "r": 0,
          "layer": 0
        },
        {
          "id": 3,
          "c": 6,
          "r": 0,
          "layer": 0
        },
        {
          "id": 4,
          "c": 8,
          "r": 0,
          "layer": 0
        },
        {
          "id": 5,
          "c": 10,
          "r": 0,
          "layer": 0
        },
        {
          "id": 6,
          "c": 0,
          "r": 2,
          "layer": 0
        },
        {
          "id": 7,
          "c": 2,
          "r": 2,
          "layer": 0
        },
        {
          "id": 8,
          "c": 4,
          "r": 2,
          "layer": 0
        },
        {
          "id": 9,
          "c": 6,
          "r": 2,
          "layer": 0
        },
        {
          "id": 10,
          "c": 8,
          "r": 2,
          "layer": 0
        },
        {
          "id": 11,
          "c": 10,
          "r": 2,
          "layer": 0
        },
        {
          "id": 12,
          "c": 0,
          "r": 4,
          "layer": 0
        },
        {
          "id": 13,
          "c": 2,
          "r": 4,
          "layer": 0
        },
        {
          "id": 14,
          "c": 4,
          "r": 4,
          "layer": 0
        },
        {
          "id": 15,
          "c": 6,
          "r": 4,
          "layer": 0
        },
        {
          "id": 16,
          "c": 8,
          "r": 4,
          "layer": 0
        },
        {
          "id": 17,
          "c": 10,
          "r": 4,
          "layer": 0
        },
        {
          "id": 18,
          "c": 0,
          "r": 6,
          "layer": 0
        },
        {
          "id": 19,
          "c": 2,
          "r": 6,
          "layer": 0
        },
        {
          "id": 20,
          "c": 4,
          "r": 6,
          "layer": 0
        },
        {
          "id": 21,
          "c": 6,
          "r": 6,
          "layer": 0
        },
        {
          "id": 22,
          "c": 8,
          "r": 6,
          "layer": 0
        },
        {
          "id": 23,
          "c": 10,
          "r": 6,
          "layer": 0
        },
        {
          "id": 24,
          "c": 0,
          "r": 8,
          "layer": 0
        },
        {
          "id": 25,
          "c": 2,
          "r": 8,
          "layer": 0
        },
        {
          "id": 26,
          "c": 4,
          "r": 8,
          "layer": 0
        },
        {
          "id": 27,
          "c": 6,
          "r": 8,
          "layer": 0
        },
        {
          "id": 28,
          "c": 8,
          "r": 8,
          "layer": 0
        },
        {
          "id": 29,
          "c": 10,
          "r": 8,
          "layer": 0
        },
        {
          "id": 30,
          "c": 1,
          "r": 1,
          "layer": 1
        },
        {
          "id": 31,
          "c": 3,
          "r": 1,
          "layer": 1
        },
        {
          "id": 32,
          "c": 5,
          "r": 1,
          "layer": 1
        },
        {
          "id": 33,
          "c": 7,
          "r": 1,
          "layer": 1
        },
        {
          "id": 34,
          "c": 1,
          "r": 3,
          "layer": 1
        },
        {
          "id": 35,
          "c": 3,
          "r": 3,
          "layer": 1
        },
        {
          "id": 36,
          "c": 5,
          "r": 3,
          "layer": 1
        },
        {
          "id": 37,
          "c": 7,
          "r": 3,
          "layer": 1
        },
        {
          "id": 38,
          "c": 1,
          "r": 5,
          "layer": 1
        },
        {
          "id": 39,
          "c": 3,
          "r": 5,
          "layer": 1
        },
        {
          "id": 40,
          "c": 5,
          "r": 5,
          "layer": 1
        },
        {
          "id": 41,
          "c": 7,
          "r": 5,
          "layer": 1
        },
        {
          "id": 42,
          "c": 1,
          "r": 7,
          "layer": 1
        },
        {
          "id": 43,
          "c": 3,
          "r": 7,
          "layer": 1
        },
        {
          "id": 44,
          "c": 5,
          "r": 7,
          "layer": 1
        },
        {
          "id": 45,
          "c": 7,
          "r": 7,
          "layer": 1
        },
        {
          "id": 46,
          "c": 2,
          "r": 2,
          "layer": 2
        },
        {
          "id": 47,
          "c": 4,
          "r": 2,
          "layer": 2
        },
        {
          "id": 48,
          "c": 6,
          "r": 2,
          "layer": 2
        },
        {
          "id": 49,
          "c": 2,
          "r": 4,
          "layer": 2
        },
        {
          "id": 50,
          "c": 4,
          "r": 4,
          "layer": 2
        },
        {
          "id": 51,
          "c": 6,
          "r": 4,
          "layer": 2
        },
        {
          "id": 52,
          "c": 2,
          "r": 6,
          "layer": 2
        },
        {
          "id": 53,
          "c": 4,
          "r": 6,
          "layer": 2
        },
        {
          "id": 54,
          "c": 6,
          "r": 6,
          "layer": 2
        },
        {
          "id": 55,
          "c": 3,
          "r": 3,
          "layer": 3
        },
        {
          "id": 56,
          "c": 5,
          "r": 3,
          "layer": 3
        },
        {
          "id": 57,
          "c": 3,
          "r": 5,
          "layer": 3
        },
        {
          "id": 58,
          "c": 5,
          "r": 5,
          "layer": 3
        },
        {
          "id": 59,
          "c": 4,
          "r": 4,
          "layer": 4
        }
      ],
      "types": [
        "dong",
        "tiao9",
        "xi",
        "tiao2",
        "tiao5",
        "tong3",
        "wan3",
        "wan6",
        "tiao2",
        "bei",
        "bei",
        "zhong",
        "bai",
        "wan9",
        "tiao9",
        "tiao5",
        "bei",
        "zhong",
        "wan3",
        "zhong",
        "bei",
        "wan9",
        "wan3",
        "tong3",
        "tong1",
        "dong",
        "bai",
        "tong1",
        "wan9",
        "wan6",
        "tong7",
        "tong1",
        "xi",
        "tong1",
        "bei",
        "tong7",
        "bei",
        "wan6",
        "wan1",
        "wan8",
        "bei",
        "tong7",
        "dong",
        "bei",
        "wan1",
        "dong",
        "nan",
        "wan8",
        "zhong",
        "tong7",
        "wan8",
        "wan8",
        "tong7",
        "tong7",
        "fa",
        "fa",
        "wan3",
        "wan9",
        "wan6",
        "nan"
      ],
      "solution": [
        59,
        58,
        54,
        55,
        29,
        5,
        45,
        23,
        46,
        11,
        17,
        30,
        28,
        57,
        49,
        0,
        34,
        6,
        53,
        52,
        44,
        43,
        42,
        56,
        24,
        27,
        38,
        25,
        26,
        12,
        18,
        51,
        41,
        22,
        47,
        50,
        35,
        39,
        40,
        21,
        19,
        20,
        48,
        13,
        33,
        32,
        31,
        37,
        10,
        36,
        9,
        16,
        4,
        7,
        1,
        14,
        3,
        15,
        8,
        2
      ],
      "maxPool": 3
    },
    {
      "id": 10,
      "title": "\u5927\u5173",
      "blurb": "\u6311\u6218 \xB7 70\u5F20 \xB7 5\u5C42",
      "tiles": [
        {
          "id": 0,
          "c": 0,
          "r": 0,
          "layer": 0
        },
        {
          "id": 1,
          "c": 2,
          "r": 0,
          "layer": 0
        },
        {
          "id": 2,
          "c": 4,
          "r": 0,
          "layer": 0
        },
        {
          "id": 3,
          "c": 6,
          "r": 0,
          "layer": 0
        },
        {
          "id": 4,
          "c": 8,
          "r": 0,
          "layer": 0
        },
        {
          "id": 5,
          "c": 10,
          "r": 0,
          "layer": 0
        },
        {
          "id": 6,
          "c": 12,
          "r": 0,
          "layer": 0
        },
        {
          "id": 7,
          "c": 0,
          "r": 2,
          "layer": 0
        },
        {
          "id": 8,
          "c": 2,
          "r": 2,
          "layer": 0
        },
        {
          "id": 9,
          "c": 4,
          "r": 2,
          "layer": 0
        },
        {
          "id": 10,
          "c": 6,
          "r": 2,
          "layer": 0
        },
        {
          "id": 11,
          "c": 8,
          "r": 2,
          "layer": 0
        },
        {
          "id": 12,
          "c": 10,
          "r": 2,
          "layer": 0
        },
        {
          "id": 13,
          "c": 12,
          "r": 2,
          "layer": 0
        },
        {
          "id": 14,
          "c": 0,
          "r": 4,
          "layer": 0
        },
        {
          "id": 15,
          "c": 2,
          "r": 4,
          "layer": 0
        },
        {
          "id": 16,
          "c": 4,
          "r": 4,
          "layer": 0
        },
        {
          "id": 17,
          "c": 6,
          "r": 4,
          "layer": 0
        },
        {
          "id": 18,
          "c": 8,
          "r": 4,
          "layer": 0
        },
        {
          "id": 19,
          "c": 10,
          "r": 4,
          "layer": 0
        },
        {
          "id": 20,
          "c": 12,
          "r": 4,
          "layer": 0
        },
        {
          "id": 21,
          "c": 0,
          "r": 6,
          "layer": 0
        },
        {
          "id": 22,
          "c": 2,
          "r": 6,
          "layer": 0
        },
        {
          "id": 23,
          "c": 4,
          "r": 6,
          "layer": 0
        },
        {
          "id": 24,
          "c": 6,
          "r": 6,
          "layer": 0
        },
        {
          "id": 25,
          "c": 8,
          "r": 6,
          "layer": 0
        },
        {
          "id": 26,
          "c": 10,
          "r": 6,
          "layer": 0
        },
        {
          "id": 27,
          "c": 12,
          "r": 6,
          "layer": 0
        },
        {
          "id": 28,
          "c": 0,
          "r": 8,
          "layer": 0
        },
        {
          "id": 29,
          "c": 2,
          "r": 8,
          "layer": 0
        },
        {
          "id": 30,
          "c": 4,
          "r": 8,
          "layer": 0
        },
        {
          "id": 31,
          "c": 6,
          "r": 8,
          "layer": 0
        },
        {
          "id": 32,
          "c": 8,
          "r": 8,
          "layer": 0
        },
        {
          "id": 33,
          "c": 10,
          "r": 8,
          "layer": 0
        },
        {
          "id": 34,
          "c": 12,
          "r": 8,
          "layer": 0
        },
        {
          "id": 35,
          "c": 1,
          "r": 1,
          "layer": 1
        },
        {
          "id": 36,
          "c": 3,
          "r": 1,
          "layer": 1
        },
        {
          "id": 37,
          "c": 5,
          "r": 1,
          "layer": 1
        },
        {
          "id": 38,
          "c": 7,
          "r": 1,
          "layer": 1
        },
        {
          "id": 39,
          "c": 9,
          "r": 1,
          "layer": 1
        },
        {
          "id": 40,
          "c": 1,
          "r": 3,
          "layer": 1
        },
        {
          "id": 41,
          "c": 3,
          "r": 3,
          "layer": 1
        },
        {
          "id": 42,
          "c": 5,
          "r": 3,
          "layer": 1
        },
        {
          "id": 43,
          "c": 7,
          "r": 3,
          "layer": 1
        },
        {
          "id": 44,
          "c": 9,
          "r": 3,
          "layer": 1
        },
        {
          "id": 45,
          "c": 1,
          "r": 5,
          "layer": 1
        },
        {
          "id": 46,
          "c": 3,
          "r": 5,
          "layer": 1
        },
        {
          "id": 47,
          "c": 5,
          "r": 5,
          "layer": 1
        },
        {
          "id": 48,
          "c": 7,
          "r": 5,
          "layer": 1
        },
        {
          "id": 49,
          "c": 9,
          "r": 5,
          "layer": 1
        },
        {
          "id": 50,
          "c": 1,
          "r": 7,
          "layer": 1
        },
        {
          "id": 51,
          "c": 3,
          "r": 7,
          "layer": 1
        },
        {
          "id": 52,
          "c": 5,
          "r": 7,
          "layer": 1
        },
        {
          "id": 53,
          "c": 7,
          "r": 7,
          "layer": 1
        },
        {
          "id": 54,
          "c": 9,
          "r": 7,
          "layer": 1
        },
        {
          "id": 55,
          "c": 2,
          "r": 2,
          "layer": 2
        },
        {
          "id": 56,
          "c": 4,
          "r": 2,
          "layer": 2
        },
        {
          "id": 57,
          "c": 6,
          "r": 2,
          "layer": 2
        },
        {
          "id": 58,
          "c": 2,
          "r": 4,
          "layer": 2
        },
        {
          "id": 59,
          "c": 4,
          "r": 4,
          "layer": 2
        },
        {
          "id": 60,
          "c": 6,
          "r": 4,
          "layer": 2
        },
        {
          "id": 61,
          "c": 2,
          "r": 6,
          "layer": 2
        },
        {
          "id": 62,
          "c": 4,
          "r": 6,
          "layer": 2
        },
        {
          "id": 63,
          "c": 6,
          "r": 6,
          "layer": 2
        },
        {
          "id": 64,
          "c": 3,
          "r": 3,
          "layer": 3
        },
        {
          "id": 65,
          "c": 5,
          "r": 3,
          "layer": 3
        },
        {
          "id": 66,
          "c": 3,
          "r": 5,
          "layer": 3
        },
        {
          "id": 67,
          "c": 5,
          "r": 5,
          "layer": 3
        },
        {
          "id": 68,
          "c": 4,
          "r": 4,
          "layer": 4
        },
        {
          "id": 69,
          "c": 6,
          "r": 4,
          "layer": 4
        }
      ],
      "types": [
        "nan",
        "wan1",
        "wan2",
        "xi",
        "tong1",
        "wan9",
        "tiao3",
        "wan7",
        "bei",
        "dong",
        "tiao3",
        "tiao3",
        "tiao1",
        "nan",
        "wan2",
        "tong8",
        "tong8",
        "wan1",
        "tong5",
        "bei",
        "xi",
        "xi",
        "wan5",
        "wan5",
        "tong5",
        "nan",
        "wan7",
        "wan5",
        "tiao8",
        "dong",
        "wan2",
        "tiao8",
        "nan",
        "zhong",
        "wan9",
        "tiao3",
        "wan7",
        "tong1",
        "tiao1",
        "nan",
        "wan7",
        "bei",
        "nan",
        "wan9",
        "wan5",
        "xi",
        "bei",
        "tong3",
        "wan2",
        "tiao3",
        "tong3",
        "tong5",
        "wan9",
        "wan7",
        "tiao3",
        "fa",
        "nan",
        "bei",
        "bai",
        "nan",
        "tong5",
        "bai",
        "tiao5",
        "fa",
        "tong3",
        "wan7",
        "tiao5",
        "bei",
        "tong3",
        "zhong"
      ],
      "solution": [
        34,
        69,
        54,
        33,
        27,
        44,
        39,
        13,
        68,
        64,
        67,
        6,
        65,
        57,
        56,
        5,
        63,
        55,
        66,
        62,
        58,
        53,
        20,
        61,
        35,
        49,
        60,
        45,
        59,
        26,
        0,
        36,
        32,
        52,
        43,
        46,
        51,
        37,
        47,
        19,
        38,
        50,
        4,
        12,
        3,
        40,
        14,
        7,
        31,
        21,
        1,
        28,
        22,
        23,
        42,
        30,
        2,
        48,
        11,
        25,
        41,
        8,
        18,
        10,
        29,
        9,
        15,
        24,
        17,
        16
      ],
      "maxPool": 3
    }
  ];
  function levelById(id) {
    const found = LEVELS.find((level) => level.id === id);
    if (!found) throw new Error("\u6CA1\u6709\u8FD9\u4E00\u5173: " + id);
    return found;
  }

  // assets/scripts/core/motion.ts
  var MOTION = {
    flyMs: 200,
    pairHoldMs: 320,
    shatterMs: 400,
    /** Remaining tray tiles slide left after a pair leaves. */
    shiftMs: 220,
    /** Soft flourish on an empty board before the win card finishes fading in. */
    winFlourishMs: 480,
    stuckBufferMs: 1500,
    dialogFadeMs: 320,
    fragmentCount: 16,
    fragmentColors: ["#F6E7C4", "#E8C98A", "#C9A36B", "#8C5E34", "#F7F1E3", "#D4B06A", "#A67C52", "#EFE2CC"]
  };
  function incomingSlotIndex(poolBefore) {
    return poolBefore;
  }

  // assets/scripts/core/layout.ts
  var DESIGN_W = 720;
  var DESIGN_H = 1280;
  function computeLayout(width = DESIGN_W, height = DESIGN_H) {
    const topH = 108;
    const topBar = { x: 0, y: 0, w: width, h: topH };
    const selectW = 148;
    const selectH = 76;
    const selectBtn2 = { x: width - 18 - selectW, y: (topH - selectH) / 2, w: selectW, h: selectH };
    const title2 = { x: 24, y: 12, w: width - selectW - 56, h: 34 };
    const levelText2 = { x: 24, y: 50, w: 340, h: 46 };
    const remainText2 = { x: 360, y: 56, w: selectBtn2.x - 372, h: 36 };
    const pool2 = { x: 20, y: topH + 14, w: width - 40, h: 204 };
    const slotW = 136;
    const slotH = 172;
    const slotGap = 14;
    const slotsTotal = slotW * 4 + slotGap * 3;
    const slotX0 = pool2.x + (pool2.w - slotsTotal) / 2;
    const slotY = pool2.y + (pool2.h - slotH) / 2;
    const slots2 = [0, 1, 2, 3].map((i) => ({
      x: slotX0 + i * (slotW + slotGap),
      y: slotY,
      w: slotW,
      h: slotH
    }));
    const bottomH = 136;
    const bottomY = height - bottomH - 18;
    const btnGap = 14;
    const btnW = (width - 32 - btnGap * 2) / 3;
    const labels = ["\u64A4\u9500", "\u63D0\u793A", "\u6D17\u724C"];
    const ids = ["undo", "hint", "shuffle"];
    const buttons = ids.map((id, i) => ({
      id,
      label: labels[i],
      rect: { x: 16 + i * (btnW + btnGap), y: bottomY, w: btnW, h: bottomH }
    }));
    const tableTop = pool2.y + pool2.h + 12;
    const table2 = { x: 10, y: tableTop, w: width - 20, h: bottomY - 12 - tableTop };
    return { width, height, topBar, title: title2, levelText: levelText2, remainText: remainText2, selectBtn: selectBtn2, pool: pool2, slots: slots2, table: table2, buttons };
  }
  function landingSlots(layout = computeLayout()) {
    return layout.slots;
  }
  function landingIndex(poolBefore) {
    return incomingSlotIndex(poolBefore);
  }
  function layoutTiles(tiles, area) {
    if (tiles.length === 0) return { placed: [], tileW: 0, tileH: 0 };
    let minC = Infinity;
    let maxC = -Infinity;
    let minR = Infinity;
    let maxR = -Infinity;
    for (const tile of tiles) {
      if (tile.c < minC) minC = tile.c;
      if (tile.c + 2 > maxC) maxC = tile.c + 2;
      if (tile.r < minR) minR = tile.r;
      if (tile.r + 2 > maxR) maxR = tile.r + 2;
    }
    const spanC = Math.max(1, maxC - minC);
    const spanR = Math.max(1, maxR - minR);
    const pad = 8;
    const innerW = Math.max(1, area.w - pad * 2);
    const innerH = Math.max(1, area.h - pad * 2);
    const unit = Math.min(innerW / spanC, innerH / (spanR * 1.28));
    const cellW = unit;
    const cellH = unit * 1.28;
    const tileW = cellW * 2 * 0.9;
    const tileH = cellH * 2 * 0.9;
    const usedW = spanC * cellW;
    const usedH = spanR * cellH;
    const originX = area.x + (area.w - usedW) / 2;
    const originY = area.y + (area.h - usedH) / 2;
    const placed = [];
    for (const tile of tiles) {
      const left = originX + (tile.c - minC) * cellW + (cellW * 2 - tileW) / 2;
      const top = originY + (maxR - (tile.r + 2)) * cellH + (cellH * 2 - tileH) / 2;
      placed.push({ id: tile.id, layer: tile.layer, rect: { x: left, y: top, w: tileW, h: tileH } });
    }
    placed.sort((a, b) => a.layer - b.layer || a.rect.y - b.rect.y || a.rect.x - b.rect.x);
    return { placed, tileW, tileH };
  }

  // assets/scripts/core/sound.ts
  var MASTER = 0.2;
  var shared;
  function context() {
    if (shared !== void 0) return shared;
    const host = globalThis;
    try {
      const Maker = host.AudioContext || host.webkitAudioContext;
      if (Maker) shared = new Maker();
      else if (host.wx && host.wx.createWebAudioContext) shared = host.wx.createWebAudioContext();
      else shared = null;
    } catch (_err) {
      shared = null;
    }
    return shared;
  }
  function tone(ctx, freq, start, duration, gain, type = "sine") {
    const osc = ctx.createOscillator();
    const amp = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, start);
    amp.gain.setValueAtTime(Math.max(1e-4, gain), start);
    amp.gain.exponentialRampToValueAtTime(1e-4, start + duration);
    osc.connect(amp);
    amp.connect(ctx.destination);
    osc.start(start);
    osc.stop(start + duration + 0.02);
  }
  function noise(ctx, start, duration, gain) {
    const length = Math.max(1, Math.floor(ctx.sampleRate * duration));
    const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < length; i++) {
      const fade = 1 - i / length;
      data[i] = (Math.random() * 2 - 1) * fade * fade;
    }
    const source = ctx.createBufferSource();
    source.buffer = buffer;
    const amp = ctx.createGain();
    amp.gain.setValueAtTime(gain, start);
    amp.gain.exponentialRampToValueAtTime(1e-4, start + duration);
    source.connect(amp);
    amp.connect(ctx.destination);
    source.start(start);
  }
  function play(cue, ctx) {
    const now = ctx.currentTime;
    const g = MASTER;
    if (cue === "tap") tone(ctx, 740, now, 0.04, g * 0.7);
    else if (cue === "land") {
      tone(ctx, 180, now, 0.09, g * 0.85, "triangle");
      noise(ctx, now, 0.05, g * 0.18);
    } else if (cue === "clear") {
      noise(ctx, now, 0.08, g * 0.28);
      tone(ctx, 523, now, 0.22, g * 0.55);
      tone(ctx, 784, now + 0.04, 0.28, g * 0.4);
    } else if (cue === "fail") {
      const osc = ctx.createOscillator();
      const amp = ctx.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(196, now);
      osc.frequency.exponentialRampToValueAtTime(130, now + 0.36);
      amp.gain.setValueAtTime(g * 0.7, now);
      amp.gain.exponentialRampToValueAtTime(1e-4, now + 0.36);
      osc.connect(amp);
      amp.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.4);
    } else if (cue === "win") {
      tone(ctx, 523, now, 0.22, g * 0.55);
      tone(ctx, 659, now + 0.16, 0.22, g * 0.5);
      tone(ctx, 784, now + 0.32, 0.3, g * 0.45);
    } else tone(ctx, 620, now, 0.03, g * 0.45);
  }
  function playCue(cue) {
    const ctx = context();
    if (!ctx) return;
    try {
      if (ctx.state === "suspended" && ctx.resume) void ctx.resume();
      play(cue, ctx);
    } catch (_err) {
    }
  }

  // assets/scripts/core/geom.ts
  var Rng32 = class _Rng32 {
    constructor(state) {
      this.state = state;
    }
    next() {
      let a = this.state >>> 0;
      a = a + 1831565813 >>> 0;
      let t = Math.imul(a ^ a >>> 15, 1 | a);
      t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
      this.state = (t ^ t >>> 14) >>> 0;
      return this.state / 4294967296;
    }
    fork() {
      return new _Rng32(this.state);
    }
  };
  function mulberry32(seed) {
    return new Rng32(seed >>> 0);
  }
  function overlaps(a, b) {
    return a.c < b.c + 2 && b.c < a.c + 2 && a.r < b.r + 2 && b.r < a.r + 2;
  }
  function buildSides(tiles) {
    let max = 0;
    for (const tile of tiles) if (tile.id > max) max = tile.id;
    const left = [];
    const right = [];
    for (let i = 0; i <= max; i++) {
      left.push([]);
      right.push([]);
    }
    for (const tile of tiles) {
      const leftSlot = { c: tile.c - 2, r: tile.r };
      const rightSlot = { c: tile.c + 2, r: tile.r };
      for (const other of tiles) {
        if (other.id === tile.id || other.layer !== tile.layer) continue;
        if (overlaps(other, leftSlot)) left[tile.id].push(other.id);
        if (overlaps(other, rightSlot)) right[tile.id].push(other.id);
      }
    }
    return { left, right };
  }
  function bothSidesBlocked(sides, present, id) {
    let left = false;
    let right = false;
    const lefts = sides.left[id] || [];
    const rights = sides.right[id] || [];
    for (let i = 0; i < lefts.length; i++) {
      if (present(lefts[i])) {
        left = true;
        break;
      }
    }
    for (let i = 0; i < rights.length; i++) {
      if (present(rights[i])) {
        right = true;
        break;
      }
    }
    return left && right;
  }
  function buildCoverers(tiles) {
    let max = 0;
    for (const tile of tiles) if (tile.id > max) max = tile.id;
    const coverers = [];
    for (let i = 0; i <= max; i++) coverers.push([]);
    for (const upper of tiles) {
      for (const lower of tiles) {
        if (upper.id === lower.id) continue;
        if (upper.layer > lower.layer && overlaps(upper, lower)) coverers[lower.id].push(upper.id);
      }
    }
    return coverers;
  }
  function randomUncoverOrder(tiles, rng) {
    const coverers = buildCoverers(tiles);
    const sides = buildSides(tiles);
    const remaining = new Set(tiles.map((tile) => tile.id));
    const order = [];
    while (remaining.size > 0) {
      const free = [];
      for (const id of remaining) {
        let covered = false;
        const above = coverers[id];
        for (let i = 0; i < above.length; i++) {
          if (remaining.has(above[i])) {
            covered = true;
            break;
          }
        }
        if (covered) continue;
        if (bothSidesBlocked(sides, (other) => remaining.has(other), id)) continue;
        free.push(id);
      }
      if (free.length === 0) throw new Error("no free tile \u2014 coverage cycle");
      const pick = free[Math.floor(rng() * free.length)];
      order.push(pick);
      remaining.delete(pick);
    }
    return order;
  }

  // assets/scripts/core/types.ts
  var SLOT_COUNT = 4;
  var COPY = {
    gameTitle: "\u9EBB\u5C06\u5BF9\u5BF9\u6D88\u9664",
    /** Hint, then the end dialog, after a fourth unmatched tile fills the tray. */
    stuckHint: "\u6CA1\u6709\u53EF\u4EE5\u6D88\u9664\u7684\u4E86",
    loseTitle: "\u6CA1\u6709\u53EF\u4EE5\u6D88\u9664\u7684\u4E86",
    restart: "\u91CD\u65B0\u5F00\u59CB",
    undo: "\u64A4\u9500",
    hint: "\u63D0\u793A",
    shuffle: "\u6D17\u724C",
    winTitle: "\u8FC7\u5173\u4E86",
    winLead: "\u8FD9\u4E00\u5173\u7684\u724C\u90FD\u6D88\u5B8C\u4E86",
    next: "\u4E0B\u4E00\u5173",
    backToLevels: "\u8FD4\u56DE\u9009\u5173",
    replayLevel: "\u518D\u73A9\u4E00\u6B21",
    select: "\u9009\u5173",
    leaveTitle: "\u8981\u79BB\u5F00\u8FD9\u4E00\u5173\u5417\uFF1F",
    keepPlaying: "\u7EE7\u7EED\u73A9",
    goSelect: "\u53BB\u9009\u5173",
    hintToast: "\u70B9\u8FD9\u5F20\u4EAE\u7740\u7684\u724C",
    hintRefuse: "\u8FD9\u4E00\u6B65\u6BD4\u8F83\u96BE\uFF0C\u8BF7\u5148\u64A4\u9500\uFF0C\u6216\u6D17\u724C\u540E\u518D\u8981\u63D0\u793A",
    undoEmpty: "\u6CA1\u6709\u53EF\u64A4\u9500\u7684\u4E86",
    shuffled: "\u5DF2\u6D17\u724C",
    shuffleFail: "\u8FD9\u5C40\u6682\u65F6\u6D17\u4E0D\u5F00\uFF0C\u8BF7\u518D\u8BD5\u4E00\u6B21",
    how1: "\u53EA\u70B9\u6CA1\u88AB\u76D6\u4F4F\u3001\u5DE6\u53F3\u7A7A\u51FA\u4E00\u8FB9\u7684\u724C",
    how2: "\u724C\u4F1A\u8FDB\u5165\u4E0A\u65B9\u56DB\u4E2A\u683C\u5B50",
    how3: "\u4E24\u5F20\u4E00\u6837\u7684\u4F1A\u81EA\u52A8\u6D88\u6389",
    level1Tip: "\u6CA1\u88AB\u76D6\u4F4F\uFF0C\u5DE6\u53F3\u7A7A\u51FA\u4E00\u8FB9\uFF0C\u624D\u80FD\u70B9",
    homeLead: "\u51D1\u9F50\u4E00\u5BF9\u5C31\u4F1A\u6D88\u6389\uFF0C\u6E05\u7A7A\u724C\u684C\u5C31\u8FC7\u5173",
    remain: (n) => `\u5269\u4F59 ${n} \u5BF9`,
    levelLabel: (n) => `\u7B2C ${n} \u5173`
  };

  // assets/scripts/core/sim.ts
  function makeSim(tiles, types, removed, pool2) {
    const nextRemoved = removed ? removed.slice() : new Uint8Array(types.length);
    return {
      tiles,
      types,
      coverers: buildCoverers(tiles),
      sides: buildSides(tiles),
      removed: nextRemoved,
      pool: pool2 ? pool2.slice() : []
    };
  }
  function isCovered(sim, id) {
    const above = sim.coverers[id];
    for (let i = 0; i < above.length; i++) {
      if (!sim.removed[above[i]]) return true;
    }
    return false;
  }
  function boardCount(sim) {
    let count = 0;
    for (let i = 0; i < sim.removed.length; i++) if (!sim.removed[i]) count++;
    return count;
  }
  function isBothSidesBlocked(sim, id) {
    return bothSidesBlocked(sim.sides, (other) => sim.removed[other] === 0, id);
  }
  function isPlayable(sim, id) {
    return sim.removed[id] === 0 && !isCovered(sim, id) && !isBothSidesBlocked(sim, id);
  }
  function freeIds(sim) {
    const ids = [];
    for (const tile of sim.tiles) {
      if (isPlayable(sim, tile.id)) ids.push(tile.id);
    }
    return ids;
  }
  function applyTap(sim, id) {
    if (id < 0 || id >= sim.removed.length || sim.removed[id]) {
      return { kind: "reject", reason: "missing" };
    }
    if (isCovered(sim, id)) return { kind: "reject", reason: "covered" };
    if (isBothSidesBlocked(sim, id)) return { kind: "reject", reason: "blocked" };
    if (sim.pool.length >= SLOT_COUNT) return { kind: "reject", reason: "no-space" };
    const type = sim.types[id];
    let matchIdx = -1;
    for (let i = 0; i < sim.pool.length; i++) {
      if (sim.types[sim.pool[i]] === type) {
        matchIdx = i;
        break;
      }
    }
    sim.removed[id] = 1;
    let clearedIds;
    if (matchIdx >= 0) {
      const other = sim.pool[matchIdx];
      sim.pool.splice(matchIdx, 1);
      clearedIds = [other, id];
    } else {
      sim.pool.push(id);
    }
    if (boardCount(sim) === 0) {
      if (sim.pool.length === 0) return { kind: "win", placedId: id, clearedIds };
      return { kind: "lose", reason: "stuck", placedId: id, clearedIds };
    }
    if (sim.pool.length >= SLOT_COUNT) {
      return { kind: "lose", reason: "stuck", placedId: id, clearedIds };
    }
    return { kind: "move", placedId: id, clearedIds };
  }
  function revertPlacement(sim, id, clearedIds) {
    sim.removed[id] = 0;
    if (clearedIds && clearedIds.length === 2) {
      const other = clearedIds[0];
      sim.pool.push(other);
      return;
    }
    const idx = sim.pool.lastIndexOf(id);
    if (idx >= 0) sim.pool.splice(idx, 1);
  }

  // assets/scripts/core/solver.ts
  function solve(source, limit = 25e4, matchFirst = true) {
    const work = makeSim(source.tiles, source.types, source.removed, source.pool);
    const path = [];
    const failed = /* @__PURE__ */ new Set();
    let nodes = 0;
    let limited = false;
    const done = dfs();
    return { solution: done ? path.slice() : null, limited, nodes };
    function key() {
      let bits = "";
      const removed = work.removed;
      for (let i = 0; i < removed.length; i++) bits += removed[i] ? "1" : "0";
      const types = [];
      for (const id of work.pool) types.push(work.types[id]);
      types.sort();
      return bits + "|" + types.join(",");
    }
    function openScore(id) {
      const type = work.types[id];
      let freePartners = 0;
      let easiestCover = 99;
      for (const tile of work.tiles) {
        if (tile.id === id || work.removed[tile.id]) continue;
        if (work.types[tile.id] !== type) continue;
        if (isPlayable(work, tile.id)) freePartners++;
        else {
          let covers = 0;
          const above = work.coverers[tile.id];
          for (let i = 0; i < above.length; i++) if (!work.removed[above[i]]) covers++;
          if (covers < easiestCover) easiestCover = covers;
        }
      }
      return freePartners * 100 - easiestCover;
    }
    function dfs() {
      if (limited) return false;
      if (boardCount(work) === 0) return work.pool.length === 0;
      if (++nodes > limit) {
        limited = true;
        return false;
      }
      const stateKey = key();
      if (failed.has(stateKey)) return false;
      const free = freeIds(work);
      const matches = [];
      const opens = [];
      for (const id of free) {
        const type = work.types[id];
        let inPool = false;
        for (const poolId of work.pool) {
          if (work.types[poolId] === type) {
            inPool = true;
            break;
          }
        }
        if (inPool) matches.push(id);
        else opens.push(id);
      }
      let moves;
      if (matchFirst && matches.length > 0) {
        moves = matches;
      } else if (work.pool.length >= 3) {
        moves = matches;
      } else {
        opens.sort((a, b) => openScore(b) - openScore(a));
        moves = matches.concat(opens);
      }
      if (moves.length === 0) {
        failed.add(stateKey);
        return false;
      }
      for (const id of moves) {
        const outcome = applyTap(work, id);
        if (outcome.kind === "win") {
          path.push(id);
          return true;
        }
        if (outcome.kind === "reject") continue;
        if (outcome.kind === "lose") {
          revertPlacement(work, id, outcome.clearedIds);
          continue;
        }
        path.push(id);
        if (dfs()) return true;
        path.pop();
        revertPlacement(work, id, outcome.clearedIds);
        if (limited) return false;
      }
      failed.add(stateKey);
      return false;
    }
  }

  // assets/scripts/core/sequence.ts
  function boardCounts(ids, types) {
    const counts = /* @__PURE__ */ new Map();
    for (const id of ids) counts.set(types[id], (counts.get(types[id]) || 0) + 1);
    return counts;
  }
  function assignSolvable(boardTiles, types, poolIds, rng, closeBias = 0.55) {
    const order = randomUncoverOrder(boardTiles, rng);
    const counts = boardCounts(boardTiles.map((tile) => tile.id), types);
    const poolTypes = poolIds.map((id) => types[id]);
    assertPoolParity(counts, poolTypes);
    const pool2 = poolTypes.slice();
    const settledCap = SLOT_COUNT - 1;
    const assigned = /* @__PURE__ */ new Map();
    for (let step = 0; step < order.length; step++) {
      const slotsLeft = order.length - step;
      const poolSize = pool2.length;
      const mustClose = poolSize >= settledCap || slotsLeft === poolSize;
      const canOpen = poolSize < settledCap && slotsLeft >= poolSize + 2;
      const closable = pool2.filter((type) => (counts.get(type) || 0) > 0);
      const openable = [];
      for (const [type, count] of counts) {
        if (count > 0 && !pool2.includes(type)) openable.push(type);
      }
      let doClose = mustClose || !canOpen || openable.length === 0;
      if (!doClose && closable.length > 0 && rng() < closeBias) doClose = true;
      let choice;
      if (doClose) {
        if (closable.length === 0) throw new Error("shuffle could not close the pool");
        choice = closable[Math.floor(rng() * closable.length)];
        pool2.splice(pool2.indexOf(choice), 1);
      } else {
        choice = openable[Math.floor(rng() * openable.length)];
        pool2.push(choice);
      }
      const left = (counts.get(choice) || 0) - 1;
      if (left < 0) throw new Error("shuffle used a type that was gone");
      counts.set(choice, left);
      assigned.set(order[step], choice);
    }
    if (pool2.length !== 0) throw new Error("shuffle left the pool occupied");
    for (const [, count] of counts) {
      if (count !== 0) throw new Error("shuffle did not place every tile");
    }
    return { typesById: assigned, solution: order };
  }
  function assertPoolParity(counts, poolTypes) {
    const inPool = new Set(poolTypes);
    if (inPool.size !== poolTypes.length) throw new Error("pool has two tiles of one type");
    for (const type of poolTypes) {
      const count = counts.get(type) || 0;
      if (count % 2 === 0) throw new Error(`pool type ${type} has no partner on the board`);
    }
    for (const [type, count] of counts) {
      if (!inPool.has(type) && count % 2 !== 0) throw new Error(`board type ${type} is unpaired`);
    }
  }
  function auditSolution(args) {
    const removed = args.removed.slice();
    const pool2 = args.pool.slice();
    const coverers = buildCoverers(args.tiles);
    const sides = buildSides(args.tiles);
    let maxPool = pool2.length;
    const seen = /* @__PURE__ */ new Set();
    let board = 0;
    for (const tile of args.tiles) if (!removed[tile.id]) board++;
    if (args.solution.length !== board) {
      throw new Error(`solution has ${args.solution.length} taps but ${board} tiles are on the table`);
    }
    for (const id of args.solution) {
      if (seen.has(id)) throw new Error("solution repeats tile " + id);
      seen.add(id);
      if (removed[id]) throw new Error("solution taps a tile that already left the table " + id);
      const above = coverers[id];
      for (let i = 0; i < above.length; i++) {
        if (!removed[above[i]]) throw new Error(`tile ${id} is still covered by ${above[i]}`);
      }
      if (bothSidesBlocked(sides, (other) => !removed[other], id)) {
        throw new Error(`tile ${id} is blocked on both sides`);
      }
      if (pool2.length >= SLOT_COUNT) {
        throw new Error("solution would tap while the tray is already full at " + id);
      }
      const type = args.types[id];
      let match = -1;
      for (let i = 0; i < pool2.length; i++) {
        if (args.types[pool2[i]] === type) {
          match = i;
          break;
        }
      }
      if (match >= 0) pool2.splice(match, 1);
      else pool2.push(id);
      removed[id] = 1;
      if (pool2.length > maxPool) maxPool = pool2.length;
      if (pool2.length > SLOT_COUNT) throw new Error("pool exceeded 4");
    }
    for (const tile of args.tiles) {
      if (!removed[tile.id]) throw new Error("tile left on the table " + tile.id);
    }
    if (pool2.length !== 0) throw new Error("pool was not empty at the end: " + pool2.join(","));
    return { maxPool };
  }

  // assets/scripts/core/session.ts
  var MatchSession = class {
    constructor(level) {
      __publicField(this, "level");
      __publicField(this, "tiles");
      __publicField(this, "status", "play");
      __publicField(this, "hintId", null);
      __publicField(this, "sim");
      __publicField(this, "rng");
      __publicField(this, "hist", []);
      __publicField(this, "witness");
      __publicField(this, "witnessIndex", 0);
      /** True once the end dialog is on screen. Undo stays available during the stuck buffer before that. */
      __publicField(this, "endLocked", false);
      __publicField(this, "initialTypes");
      __publicField(this, "initialSolution");
      this.level = level;
      this.tiles = level.tiles;
      this.initialTypes = level.types.slice();
      this.initialSolution = level.solution.slice();
      this.sim = makeSim(level.tiles, level.types.slice());
      this.rng = mulberry32(level.id * 10007 + 17);
      this.witness = level.solution.slice();
    }
    restart() {
      this.sim = makeSim(this.tiles, this.initialTypes.slice());
      this.status = "play";
      this.hintId = null;
      this.hist = [];
      this.witness = this.initialSolution.slice();
      this.witnessIndex = 0;
      this.endLocked = false;
      this.rng = mulberry32(this.level.id * 10007 + 17);
    }
    getPool() {
      return this.sim.pool.slice();
    }
    typeOf(id) {
      return this.sim.types[id];
    }
    isInPool(id) {
      return this.sim.pool.indexOf(id) >= 0;
    }
    isGone(id) {
      return this.sim.removed[id] === 1 && !this.isInPool(id);
    }
    isOnBoard(id) {
      return this.sim.removed[id] === 0;
    }
    isFree(id) {
      return this.isOnBoard(id) && !isCovered(this.sim, id) && !isBothSidesBlocked(this.sim, id);
    }
    isCoveredTile(id) {
      return this.isOnBoard(id) && isCovered(this.sim, id);
    }
    /** On the table, uncovered, and blocked on both the left and the right. */
    isSideLocked(id) {
      return this.isOnBoard(id) && !isCovered(this.sim, id) && isBothSidesBlocked(this.sim, id);
    }
    boardLeft() {
      return boardCount(this.sim);
    }
    /** Pairs still on the table or sitting in the tray. Clears reduce this; moving a tile into the tray does not. */
    pairsLeft() {
      return (this.boardLeft() + this.sim.pool.length) / 2;
    }
    /** Undo is allowed through the stuck-tray buffer, and refused once the end dialog is showing. */
    canUndo() {
      return this.hist.length > 0 && !this.endLocked && this.status !== "win";
    }
    lockEnd() {
      this.endLocked = true;
    }
    tap(id) {
      if (this.status !== "play") return { kind: "reject", reason: "busy" };
      const snap = this.capture();
      const outcome = applyTap(this.sim, id);
      if (outcome.kind === "reject") return outcome;
      this.hist.push(snap);
      this.hintId = null;
      if (outcome.kind === "move" || outcome.kind === "win" || outcome.kind === "lose" && outcome.reason === "stuck") {
        this.followWitness(id);
      }
      if (outcome.kind === "win") this.status = "win";
      else if (outcome.kind === "lose") this.status = "lose";
      return outcome;
    }
    undo() {
      if (!this.canUndo()) return false;
      const snap = this.hist.pop();
      if (!snap) return false;
      this.restore(snap);
      return true;
    }
    /**
     * Highlight a tile that can legally form or finish a pair.
     * A stored line is only used when no such pair is sitting free; a failed search never guesses.
     */
    hint() {
      if (this.status !== "play") return null;
      const clearable = this.clearableTile();
      if (clearable !== null) {
        this.hintId = clearable;
        return clearable;
      }
      if (!this.witness || this.witnessIndex >= this.witness.length || !this.isLegal(this.witness[this.witnessIndex])) {
        this.witness = null;
        this.witnessIndex = 0;
        const found = solve(this.sim);
        if (!found.solution || found.solution.length === 0) {
          this.hintId = null;
          return null;
        }
        this.witness = found.solution;
      }
      const id = this.witness[this.witnessIndex];
      if (id === void 0 || !this.isLegal(id)) {
        this.hintId = null;
        return null;
      }
      this.hintId = id;
      return id;
    }
    /** Rewrite faces on the table. The returned line is audited before it is kept. */
    shuffle() {
      if (this.status !== "play") return false;
      const board = this.tiles.filter((tile) => this.sim.removed[tile.id] === 0);
      if (board.length === 0) return false;
      const snap = this.capture();
      try {
        const assigned = assignSolvable(board, this.sim.types, this.sim.pool, () => this.rng.next(), 0.5);
        for (const [id, type] of assigned.typesById) this.sim.types[id] = type;
        auditSolution({
          tiles: this.tiles,
          types: this.sim.types,
          removed: this.sim.removed,
          pool: this.sim.pool,
          solution: assigned.solution
        });
        this.hist.push(snap);
        this.witness = assigned.solution;
        this.witnessIndex = 0;
        this.hintId = null;
        return true;
      } catch (_err) {
        this.restore(snap);
        return false;
      }
    }
    /** Current winning line from this position, if one is already known or can be searched. */
    winningLine() {
      if (!this.ensureWitness()) return null;
      return this.witness.slice(this.witnessIndex);
    }
    /**
     * A legally tappable tile that can finish a pair already in the tray,
     * or start one whose partner is also tappable and for which the tray still has room.
     */
    clearableTile() {
      const free = [];
      for (const tile of this.tiles) if (this.isFree(tile.id)) free.push(tile.id);
      for (const id of free) {
        if (this.poolHas(this.typeOf(id))) return id;
      }
      if (this.sim.pool.length >= 3) return null;
      const counts = /* @__PURE__ */ new Map();
      for (const id of free) {
        const type = this.typeOf(id);
        counts.set(type, (counts.get(type) || 0) + 1);
      }
      for (const id of free) {
        if ((counts.get(this.typeOf(id)) || 0) >= 2) return id;
      }
      return null;
    }
    poolHas(type) {
      for (const id of this.sim.pool) if (this.typeOf(id) === type) return true;
      return false;
    }
    isLegal(id) {
      if (!this.isFree(id)) return false;
      if (this.sim.pool.length >= 4) return false;
      if (this.sim.pool.length === 3 && !this.poolHas(this.typeOf(id))) return false;
      return true;
    }
    ensureWitness() {
      if (this.witness && this.witnessIndex < this.witness.length) return true;
      const found = solve(this.sim);
      if (!found.solution || found.solution.length === 0) return false;
      this.witness = found.solution;
      this.witnessIndex = 0;
      return true;
    }
    followWitness(id) {
      if (this.witness && this.witness[this.witnessIndex] === id) this.witnessIndex++;
      else {
        this.witness = null;
        this.witnessIndex = 0;
      }
    }
    capture() {
      return {
        removed: this.sim.removed.slice(),
        pool: this.sim.pool.slice(),
        types: this.sim.types.slice(),
        status: this.status,
        witness: this.witness ? this.witness.slice() : null,
        witnessIndex: this.witnessIndex,
        rngState: this.rng.state,
        hintId: this.hintId
      };
    }
    restore(snap) {
      this.sim.removed = snap.removed.slice();
      this.sim.pool = snap.pool.slice();
      this.sim.types = snap.types.slice();
      this.status = snap.status;
      this.witness = snap.witness ? snap.witness.slice() : null;
      this.witnessIndex = snap.witnessIndex;
      this.rng = new Rng32(snap.rngState);
      this.hintId = snap.hintId;
    }
  };

  // assets/scripts/core/tileset.ts
  var RED = "#C62828";
  var BLUE = "#1651B0";
  var GREEN = "#1B7A32";
  var INK = "#1A120C";
  function tong(id, spoken, points) {
    return {
      id,
      suit: "tong",
      spoken,
      glyph: "",
      sub: "",
      corner: "\u7B52",
      ink: RED,
      subInk: RED,
      stripe: RED,
      pips: points.map(([x, y, color]) => ({
        x,
        y,
        r: points.length === 1 ? 20 : points.length <= 5 ? 11 : 8,
        color
      }))
    };
  }
  var FACES = [
    { id: "wan1", suit: "wan", spoken: "\u4E00\u4E07", glyph: "\u4E00", sub: "\u842C", corner: "\u842C", ink: BLUE, subInk: RED, stripe: BLUE },
    { id: "wan2", suit: "wan", spoken: "\u4E8C\u4E07", glyph: "\u4E8C", sub: "\u842C", corner: "\u842C", ink: BLUE, subInk: RED, stripe: BLUE },
    { id: "wan3", suit: "wan", spoken: "\u4E09\u4E07", glyph: "\u4E09", sub: "\u842C", corner: "\u842C", ink: BLUE, subInk: RED, stripe: BLUE },
    { id: "wan4", suit: "wan", spoken: "\u56DB\u4E07", glyph: "\u56DB", sub: "\u842C", corner: "\u842C", ink: BLUE, subInk: RED, stripe: BLUE },
    { id: "wan5", suit: "wan", spoken: "\u4E94\u4E07", glyph: "\u4E94", sub: "\u842C", corner: "\u842C", ink: BLUE, subInk: RED, stripe: BLUE },
    { id: "wan6", suit: "wan", spoken: "\u516D\u4E07", glyph: "\u516D", sub: "\u842C", corner: "\u842C", ink: BLUE, subInk: RED, stripe: BLUE },
    { id: "wan7", suit: "wan", spoken: "\u4E03\u4E07", glyph: "\u4E03", sub: "\u842C", corner: "\u842C", ink: BLUE, subInk: RED, stripe: BLUE },
    { id: "wan8", suit: "wan", spoken: "\u516B\u4E07", glyph: "\u516B", sub: "\u842C", corner: "\u842C", ink: BLUE, subInk: RED, stripe: BLUE },
    { id: "wan9", suit: "wan", spoken: "\u4E5D\u4E07", glyph: "\u4E5D", sub: "\u842C", corner: "\u842C", ink: BLUE, subInk: RED, stripe: BLUE },
    { id: "tiao1", suit: "tiao", spoken: "\u4E00\u6761", glyph: "", sub: "", corner: "\u6761", ink: GREEN, subInk: GREEN, stripe: GREEN, bars: 1 },
    { id: "tiao2", suit: "tiao", spoken: "\u4E8C\u6761", glyph: "", sub: "", corner: "\u6761", ink: GREEN, subInk: GREEN, stripe: GREEN, bars: 2 },
    { id: "tiao3", suit: "tiao", spoken: "\u4E09\u6761", glyph: "", sub: "", corner: "\u6761", ink: GREEN, subInk: GREEN, stripe: GREEN, bars: 3 },
    { id: "tiao4", suit: "tiao", spoken: "\u56DB\u6761", glyph: "", sub: "", corner: "\u6761", ink: GREEN, subInk: GREEN, stripe: GREEN, bars: 4 },
    { id: "tiao5", suit: "tiao", spoken: "\u4E94\u6761", glyph: "", sub: "", corner: "\u6761", ink: GREEN, subInk: GREEN, stripe: GREEN, bars: 5 },
    { id: "tiao6", suit: "tiao", spoken: "\u516D\u6761", glyph: "", sub: "", corner: "\u6761", ink: GREEN, subInk: GREEN, stripe: GREEN, bars: 6 },
    { id: "tiao7", suit: "tiao", spoken: "\u4E03\u6761", glyph: "", sub: "", corner: "\u6761", ink: GREEN, subInk: GREEN, stripe: GREEN, bars: 7 },
    { id: "tiao8", suit: "tiao", spoken: "\u516B\u6761", glyph: "", sub: "", corner: "\u6761", ink: GREEN, subInk: GREEN, stripe: GREEN, bars: 8 },
    { id: "tiao9", suit: "tiao", spoken: "\u4E5D\u6761", glyph: "", sub: "", corner: "\u6761", ink: GREEN, subInk: GREEN, stripe: GREEN, bars: 9 },
    tong("tong1", "\u4E00\u7B52", [[50, 50, "red"]]),
    tong("tong2", "\u4E8C\u7B52", [[50, 32, "blue"], [50, 68, "red"]]),
    tong("tong3", "\u4E09\u7B52", [[50, 24, "blue"], [50, 50, "red"], [50, 76, "blue"]]),
    tong("tong4", "\u56DB\u7B52", [[34, 34, "blue"], [66, 34, "red"], [34, 66, "red"], [66, 66, "blue"]]),
    tong("tong5", "\u4E94\u7B52", [[34, 28, "blue"], [66, 28, "red"], [50, 50, "red"], [34, 72, "red"], [66, 72, "blue"]]),
    tong("tong6", "\u516D\u7B52", [[34, 26, "blue"], [66, 26, "red"], [34, 50, "red"], [66, 50, "blue"], [34, 74, "blue"], [66, 74, "red"]]),
    tong("tong7", "\u4E03\u7B52", [[50, 20, "red"], [34, 40, "blue"], [66, 40, "red"], [34, 60, "red"], [66, 60, "blue"], [34, 80, "blue"], [66, 80, "red"]]),
    tong("tong8", "\u516B\u7B52", [[34, 22, "blue"], [66, 22, "red"], [34, 42, "red"], [66, 42, "blue"], [34, 62, "blue"], [66, 62, "red"], [34, 82, "red"], [66, 82, "blue"]]),
    tong("tong9", "\u4E5D\u7B52", [[32, 24, "blue"], [50, 24, "red"], [68, 24, "blue"], [32, 50, "red"], [50, 50, "blue"], [68, 50, "red"], [32, 76, "blue"], [50, 76, "red"], [68, 76, "blue"]]),
    { id: "dong", suit: "wind", spoken: "\u4E1C", glyph: "\u6771", sub: "", corner: "\u98CE", ink: INK, subInk: INK, stripe: INK },
    { id: "nan", suit: "wind", spoken: "\u5357", glyph: "\u5357", sub: "", corner: "\u98CE", ink: INK, subInk: INK, stripe: INK },
    { id: "xi", suit: "wind", spoken: "\u897F", glyph: "\u897F", sub: "", corner: "\u98CE", ink: INK, subInk: INK, stripe: INK },
    { id: "bei", suit: "wind", spoken: "\u5317", glyph: "\u5317", sub: "", corner: "\u98CE", ink: INK, subInk: INK, stripe: INK },
    { id: "zhong", suit: "dragon", spoken: "\u7EA2\u4E2D", glyph: "\u4E2D", sub: "", corner: "\u7BAD", ink: RED, subInk: RED, stripe: RED },
    { id: "fa", suit: "dragon", spoken: "\u53D1\u8D22", glyph: "\u767C", sub: "", corner: "\u7BAD", ink: GREEN, subInk: GREEN, stripe: GREEN },
    { id: "bai", suit: "dragon", spoken: "\u767D\u677F", glyph: "\u767D", sub: "", corner: "\u7BAD", ink: BLUE, subInk: BLUE, stripe: BLUE }
  ];
  var BY_ID = new Map(FACES.map((face) => [face.id, face]));
  function faceById(id) {
    const face = BY_ID.get(id);
    if (!face) throw new Error("unknown tile face " + id);
    return face;
  }
  var FACE_IDS = FACES.map((face) => face.id);
  function bambooBars(n) {
    const cols = n <= 4 ? n : 3;
    const rows = Math.ceil(n / cols);
    const gapX = 4;
    const gapY = 5;
    const w = n === 1 ? 16 : 12;
    const h = n === 1 ? 58 : Math.min(26, (64 - gapY * (rows - 1)) / rows);
    const originY = 46 - (rows * h + (rows - 1) * gapY) / 2;
    const bars = [];
    for (let i = 0; i < n; i++) {
      const col = i % cols;
      const row = Math.floor(i / cols);
      const rowCount = Math.min(cols, n - row * cols);
      const rowW = rowCount * w + (rowCount - 1) * gapX;
      const rowX = 50 - rowW / 2;
      bars.push({
        x: rowX + col * (w + gapX),
        y: originY + row * (h + gapY),
        w,
        h
      });
    }
    return bars;
  }

  // preview/main.ts
  var params = new URLSearchParams(location.search);
  var FAST = params.get("fast") === "1";
  function paced(ms) {
    return FAST ? 0 : ms;
  }
  var BUFFER_MS = params.has("buffer") ? Number(params.get("buffer")) : paced(MOTION.stuckBufferMs);
  var stage = document.getElementById("stage");
  stage.style.setProperty("--move", FAST ? "0ms" : `${MOTION.flyMs}ms`);
  stage.style.setProperty("--shatter", FAST ? "0ms" : `${MOTION.shatterMs}ms`);
  stage.style.setProperty("--win", FAST ? "0ms" : `${MOTION.winFlourishMs}ms`);
  var session = null;
  var rev = 0;
  var busy = false;
  var toastTimer = 0;
  var failToken = 0;
  var failTimer = 0;
  var tileButtons = /* @__PURE__ */ new Map();
  var home = el("div", "home");
  var play2 = el("div", "play");
  var topbar = el("div", "topbar");
  var title = el("div", "title");
  var levelText = el("div", "level-text");
  var remainText = el("div", "remain-text");
  var selectBtn = el("button", "select-btn");
  var pool = el("div", "pool");
  var table = el("div", "table");
  var pieces = el("div", "pieces");
  var toast = el("div", "toast");
  var trayHint = el("div", "tray-hint");
  var modal = el("div", "modal");
  var modalCard = el("div", "modal-card");
  modalCard.className = "modal-card";
  var modalTitle = el("h2", "modal-title");
  var modalTiles = el("div", "modal-tiles");
  var modalBody = el("p", "modal-body");
  var modalActions = el("div", "modal-actions");
  var barButtons = [];
  var slots = [];
  title.textContent = COPY.gameTitle;
  selectBtn.textContent = COPY.select;
  selectBtn.type = "button";
  toast.hidden = true;
  trayHint.hidden = true;
  modal.hidden = true;
  play2.hidden = true;
  stage.append(home, play2);
  play2.append(topbar, pool, table, title, levelText, remainText, selectBtn, pieces, trayHint, toast, modal);
  modal.append(modalCard);
  modalCard.append(modalTitle, modalTiles, modalBody, modalActions);
  modalTiles.hidden = true;
  function el(tag, id) {
    const node = document.createElement(tag);
    node.id = id;
    return node;
  }
  function bump() {
    rev += 1;
    stage.dataset.rev = String(rev);
  }
  function wait(ms) {
    if (ms <= 0) return Promise.resolve();
    return new Promise((resolve) => setTimeout(resolve, ms));
  }
  function showToast(text) {
    toast.hidden = false;
    toast.textContent = text;
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => {
      toast.hidden = true;
    }, FAST ? 2e3 : 2200);
    bump();
  }
  function faceMarkup(type) {
    const face = faceById(type);
    const stripe = `<span class="stripe" style="background:${face.stripe}"></span>`;
    const corner = `<span class="corner">${face.corner}</span>`;
    if (face.pips) {
      const pips = face.pips.map((pip) => `<i class="pip ${pip.color}" style="left:${pip.x}%;top:${pip.y}%;width:${pip.r * 2}%;height:${pip.r * 2}%"></i>`).join("");
      return `${stripe}<span class="pips">${pips}</span>${corner}`;
    }
    if (face.bars) {
      const bars = bambooBars(face.bars).map((bar) => `<i style="left:${bar.x}%;top:${bar.y}%;width:${bar.w}%;height:${bar.h}%"></i>`).join("");
      return `${stripe}<span class="bars">${bars}</span>${corner}`;
    }
    const sub = face.sub ? `<span class="sub" style="color:${face.subInk}">${face.sub}</span>` : "";
    return `${stripe}<span class="glyph" style="color:${face.ink}">${face.glyph}</span>${sub}${corner}`;
  }
  function place(node, rect) {
    node.style.left = `${rect.x}px`;
    node.style.top = `${rect.y}px`;
    node.style.width = `${rect.w}px`;
    node.style.height = `${rect.h}px`;
  }
  function applyChrome() {
    const layout = computeLayout();
    place(topbar, layout.topBar);
    place(title, layout.title);
    place(levelText, layout.levelText);
    place(remainText, layout.remainText);
    place(selectBtn, layout.selectBtn);
    place(pool, layout.pool);
    place(table, layout.table);
    slots.forEach((slot, index) => place(slot, layout.slots[index]));
    barButtons.forEach((button, index) => place(button, layout.buttons[index].rect));
  }
  function buildChrome() {
    const layout = computeLayout();
    for (let i = 0; i < 4; i++) {
      const slot = document.createElement("div");
      slot.className = "slot";
      slot.textContent = "\u7A7A";
      slot.dataset.slot = String(i);
      play2.append(slot);
      slots.push(slot);
    }
    for (const spec of layout.buttons) {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "bar-btn";
      button.textContent = spec.label;
      button.dataset.action = spec.id;
      play2.append(button);
      barButtons.push(button);
      button.addEventListener("click", () => {
        playCue("button");
        if (spec.id === "undo") onUndo();
        if (spec.id === "hint") onHint();
        if (spec.id === "shuffle") onShuffle();
      });
    }
    selectBtn.addEventListener("click", () => {
      playCue("button");
      openModal("leave");
    });
    applyChrome();
  }
  function renderHome() {
    cancelFail();
    home.hidden = false;
    play2.hidden = true;
    modal.hidden = true;
    home.innerHTML = "";
    const heading = document.createElement("h1");
    heading.textContent = COPY.gameTitle;
    const lead = document.createElement("p");
    lead.className = "lead";
    lead.textContent = COPY.homeLead;
    const rules = document.createElement("ol");
    rules.className = "rules";
    for (const line of [COPY.how1, COPY.how2, COPY.how3]) {
      const item = document.createElement("li");
      item.textContent = line;
      rules.append(item);
    }
    const grid = document.createElement("div");
    grid.className = "levels";
    for (const level of LEVELS) {
      const button = document.createElement("button");
      button.type = "button";
      button.innerHTML = `<span class="lv">\u7B2C ${level.id} \u5173</span><span class="sub">${level.title}</span><span class="sub">${level.blurb}</span>`;
      button.addEventListener("click", () => {
        playCue("button");
        startLevel(level.id);
      });
      grid.append(button);
    }
    home.append(heading, lead, rules, grid);
    bump();
  }
  function startLevel(id) {
    cancelFail();
    session = new MatchSession(levelById(id));
    tileButtons.forEach((button) => button.remove());
    tileButtons.clear();
    home.hidden = true;
    play2.hidden = false;
    modal.hidden = true;
    busy = false;
    renderBoard(false);
    if (id === 1) showToast(COPY.level1Tip);
    else bump();
  }
  function renderBoard(animate) {
    var _a;
    if (!session) return;
    const layout = computeLayout();
    const placed = layoutTiles(session.tiles, layout.table);
    const byId = new Map(placed.placed.map((item) => [item.id, item]));
    const poolIds = session.getPool();
    levelText.textContent = `${COPY.levelLabel(session.level.id)}  ${session.level.title}`;
    remainText.textContent = COPY.remain(session.pairsLeft());
    const alive = /* @__PURE__ */ new Set();
    for (const tile of session.tiles) {
      if (session.isGone(tile.id)) continue;
      alive.add(tile.id);
      const button = ensureTile(tile.id);
      const inPool = poolIds.indexOf(tile.id);
      const rect = inPool >= 0 ? layout.slots[inPool] : byId.get(tile.id).rect;
      button.classList.remove("landed");
      if (animate) {
        button.classList.remove("no-anim");
        void button.offsetWidth;
      } else button.classList.add("no-anim");
      button.classList.toggle("in-pool", inPool >= 0);
      button.classList.toggle("free", session.isFree(tile.id));
      button.classList.toggle("covered", session.isCoveredTile(tile.id));
      button.classList.toggle("locked", session.isSideLocked(tile.id));
      button.classList.toggle("hint", session.hintId === tile.id);
      button.disabled = !session.isFree(tile.id);
      button.style.zIndex = inPool >= 0 ? "6" : String(10 + (((_a = byId.get(tile.id)) == null ? void 0 : _a.layer) || 0));
      place(button, rect);
      button.style.fontSize = `${Math.max(20, rect.w * 0.42)}px`;
      const face = faceById(session.typeOf(tile.id));
      button.setAttribute("aria-label", face.spoken);
      button.dataset.type = face.id;
      if (button.dataset.drawn !== face.id) {
        button.innerHTML = `<span class="shell">${faceMarkup(face.id)}</span>`;
        button.dataset.drawn = face.id;
        button.classList.toggle("bai", face.id === "bai");
      }
    }
    for (const [id, button] of tileButtons) {
      if (!alive.has(id)) {
        button.remove();
        tileButtons.delete(id);
      }
    }
    paintSlotMarks(poolIds.length);
    bump();
  }
  function paintSlotMarks(occupied) {
    slots.forEach((slot, index) => slot.classList.toggle("held", index < occupied));
  }
  function ensureTile(id) {
    const existing = tileButtons.get(id);
    if (existing) return existing;
    const button = document.createElement("button");
    button.type = "button";
    button.className = "tile no-anim";
    button.dataset.id = String(id);
    button.addEventListener("click", () => {
      void onTile(id);
    });
    pieces.append(button);
    tileButtons.set(id, button);
    return button;
  }
  function readRect(button) {
    return {
      x: parseFloat(button.style.left) || 0,
      y: parseFloat(button.style.top) || 0,
      w: parseFloat(button.style.width) || 0,
      h: parseFloat(button.style.height) || 0
    };
  }
  function placeTile(button, rect, animate) {
    button.classList.toggle("no-anim", !animate);
    place(button, rect);
    button.style.fontSize = `${Math.max(20, rect.w * 0.42)}px`;
  }
  function showTrayHint(text) {
    trayHint.hidden = false;
    trayHint.textContent = text;
    bump();
  }
  function hideTrayHint() {
    trayHint.hidden = true;
  }
  function cancelFail() {
    failToken += 1;
    window.clearTimeout(failTimer);
    hideTrayHint();
  }
  async function onTile(id) {
    if (!session || busy || session.status !== "play" || !modal.hidden) return;
    if (!session.isFree(id)) return;
    hideTrayHint();
    const poolBefore = session.getPool();
    const outcome = session.tap(id);
    if (outcome.kind === "reject") return;
    busy = true;
    playCue("tap");
    await landInTray(id, poolBefore);
    playCue("land");
    if (outcome.clearedIds) {
      await wait(paced(MOTION.pairHoldMs));
      playCue("clear");
      shatterTiles(outcome.clearedIds);
      await wait(paced(MOTION.shatterMs));
      stage.style.setProperty("--move", FAST ? "0ms" : `${MOTION.shiftMs}ms`);
      renderBoard(true);
      await wait(paced(MOTION.shiftMs));
      stage.style.setProperty("--move", FAST ? "0ms" : `${MOTION.flyMs}ms`);
    } else renderBoard(false);
    if (outcome.kind === "win") {
      playCue("win");
      spawnWinFlourish();
      await wait(paced(MOTION.winFlourishMs * 0.4));
      openModal("win");
    } else if (outcome.kind === "lose") armStuckFail();
    busy = false;
    bump();
  }
  async function landInTray(id, poolBefore) {
    const rects = landingSlots();
    const index = landingIndex(poolBefore.length);
    for (let i = 0; i < poolBefore.length; i++) {
      const button = tileButtons.get(poolBefore[i]);
      if (!button) continue;
      placeTile(button, rects[i], true);
    }
    paintSlotMarks(index + 1);
    const incoming = tileButtons.get(id);
    if (!incoming) {
      await wait(paced(MOTION.flyMs));
      return;
    }
    incoming.classList.add("fly");
    incoming.classList.remove("locked", "covered");
    placeTile(incoming, rects[index], true);
    await wait(paced(MOTION.flyMs) + (FAST ? 0 : 30));
    incoming.classList.remove("fly");
    incoming.classList.add("landed");
  }
  function shatterTiles(ids) {
    for (const id of ids) {
      const button = tileButtons.get(id);
      if (!button) continue;
      const rect = readRect(button);
      spawnShatter(rect);
      button.classList.add("shattering");
    }
  }
  function spawnShatter(rect) {
    const flash = document.createElement("div");
    flash.className = "shatter-flash";
    place(flash, rect);
    pieces.append(flash);
    for (let i = 0; i < 3; i++) {
      const crack = document.createElement("i");
      crack.className = "crack";
      crack.style.left = `${rect.x + rect.w * 0.18}px`;
      crack.style.top = `${rect.y + rect.h * (0.28 + i * 0.22)}px`;
      crack.style.width = `${rect.w * (0.55 + i % 2 * 0.2)}px`;
      crack.style.transform = `rotate(${i === 1 ? -18 : 14 + i * 8}deg)`;
      pieces.append(crack);
    }
    for (let i = 0; i < MOTION.fragmentCount; i++) {
      const frag = document.createElement("i");
      frag.className = "frag";
      const fw = 14 + i % 4 * 6;
      const fh = 10 + i % 3 * 6;
      frag.style.left = `${rect.x + rect.w * (0.12 + i % 5 * 0.16)}px`;
      frag.style.top = `${rect.y + rect.h * (0.12 + Math.floor(i / 5) * 0.24)}px`;
      frag.style.width = `${fw}px`;
      frag.style.height = `${fh}px`;
      frag.style.background = MOTION.fragmentColors[i % MOTION.fragmentColors.length];
      const angle = i / MOTION.fragmentCount * Math.PI * 2 + 0.4;
      const dist = 54 + i % 5 * 22;
      frag.style.setProperty("--dx", `${Math.cos(angle) * dist}px`);
      frag.style.setProperty("--dy", `${Math.sin(angle) * dist}px`);
      frag.style.setProperty("--rot", `${i * 41 - 70}deg`);
      pieces.append(frag);
    }
    window.setTimeout(() => {
      flash.remove();
      pieces.querySelectorAll(".frag, .crack").forEach((node) => node.remove());
    }, paced(MOTION.shatterMs) + 50);
  }
  function spawnWinFlourish() {
    const table2 = computeLayout().table;
    const cx = table2.x + table2.w / 2;
    const cy = table2.y + table2.h * 0.42;
    for (let i = 0; i < 18; i++) {
      const spark = document.createElement("i");
      spark.className = "win-spark";
      const size = 12 + i % 4 * 6;
      spark.style.left = `${cx - size / 2}px`;
      spark.style.top = `${cy - size / 2}px`;
      spark.style.width = `${size}px`;
      spark.style.height = `${Math.max(8, size * 0.62)}px`;
      spark.style.background = MOTION.fragmentColors[i % MOTION.fragmentColors.length];
      const angle = i / 18 * Math.PI * 2;
      const dist = 90 + i % 5 * 34;
      spark.style.setProperty("--dx", `${Math.cos(angle) * dist}px`);
      spark.style.setProperty("--dy", `${Math.sin(angle) * dist - 36}px`);
      spark.style.setProperty("--rot", `${i * 24 - 40}deg`);
      pieces.append(spark);
    }
    window.setTimeout(() => {
      pieces.querySelectorAll(".win-spark").forEach((node) => node.remove());
    }, paced(MOTION.winFlourishMs) + 40);
  }
  function armStuckFail() {
    const token = ++failToken;
    for (const slot of slots) slot.classList.add("flash");
    showTrayHint(COPY.stuckHint);
    window.setTimeout(() => {
      for (const slot of slots) slot.classList.remove("flash");
    }, paced(280));
    if (BUFFER_MS <= 0) {
      hideTrayHint();
      openModal("lose");
      return;
    }
    failTimer = window.setTimeout(() => {
      if (token !== failToken) return;
      if (!session || session.status !== "lose" || !modal.hidden) return;
      hideTrayHint();
      openModal("lose");
    }, BUFFER_MS);
  }
  function onUndo() {
    if (!session || busy || !modal.hidden) return;
    if (!session.canUndo()) {
      showToast(COPY.undoEmpty);
      return;
    }
    cancelFail();
    session.undo();
    renderBoard(false);
  }
  function onHint() {
    if (!session || busy || session.status !== "play" || !modal.hidden) return;
    const id = session.hint();
    if (id === null) {
      showToast(COPY.hintRefuse);
      return;
    }
    renderBoard(false);
    showToast(COPY.hintToast);
  }
  function onShuffle() {
    if (!session || busy || session.status !== "play" || !modal.hidden) return;
    if (!session.shuffle()) {
      showToast(COPY.shuffleFail);
      return;
    }
    renderBoard(false);
    showToast(COPY.shuffled);
  }
  function openModal(kind) {
    var _a;
    if (!session && kind !== "leave") return;
    toast.hidden = true;
    modal.hidden = false;
    modal.classList.remove("shown");
    if (FAST || kind === "leave") modal.classList.add("shown");
    else requestAnimationFrame(() => modal.classList.add("shown"));
    modalBody.hidden = true;
    modalBody.textContent = "";
    modalActions.innerHTML = "";
    modalTiles.hidden = true;
    modalTiles.innerHTML = "";
    modalTitle.className = "";
    if (kind === "lose") {
      playCue("fail");
      session == null ? void 0 : session.lockEnd();
      modalTitle.textContent = COPY.loseTitle;
      modalTitle.style.color = "#9d2c1e";
      const poolIds = (_a = session == null ? void 0 : session.getPool()) != null ? _a : [];
      if (poolIds.length > 0) {
        modalTiles.hidden = false;
        for (const id of poolIds) {
          const face = faceById(session.typeOf(id));
          const tile = document.createElement("div");
          tile.className = `modal-tile${face.id === "bai" ? " bai" : ""}`;
          tile.dataset.type = face.id;
          tile.innerHTML = `<span class="shell">${faceMarkup(face.id)}</span>`;
          modalTiles.append(tile);
        }
      }
      addModalButton(COPY.restart, "danger", () => {
        session == null ? void 0 : session.restart();
        modal.hidden = true;
        renderBoard(false);
      });
    } else if (kind === "win") {
      modalTitle.textContent = COPY.winTitle;
      modalTitle.style.color = "#1e6b38";
      modalBody.hidden = false;
      modalBody.textContent = COPY.winLead;
      const level = session.level;
      const hasNext = LEVELS.some((item) => item.id === level.id + 1);
      addModalButton(hasNext ? COPY.next : COPY.backToLevels, "ok", () => {
        modal.hidden = true;
        if (hasNext) startLevel(level.id + 1);
        else renderHome();
      });
      addModalButton(COPY.replayLevel, "ghost", () => {
        session == null ? void 0 : session.restart();
        modal.hidden = true;
        renderBoard(false);
      });
    } else {
      modalTitle.textContent = COPY.leaveTitle;
      modalTitle.style.color = "#24180f";
      modalBody.hidden = false;
      modalBody.textContent = "\u8FD9\u4E00\u5173\u7684\u8FDB\u5EA6\u4E0D\u4F1A\u4FDD\u7559\u3002";
      addModalButton(COPY.keepPlaying, "ok", () => {
        modal.hidden = true;
        bump();
      });
      addModalButton(COPY.goSelect, "ghost", () => {
        session = null;
        renderHome();
      });
    }
    bump();
  }
  function addModalButton(label, kind, onClick) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = kind;
    button.textContent = label;
    button.addEventListener("click", () => {
      playCue("button");
      onClick();
    });
    modalActions.append(button);
  }
  function fit() {
    const scale = Math.min(window.innerWidth / 720, window.innerHeight / 1280);
    stage.style.transform = `scale(${scale})`;
  }
  buildChrome();
  renderHome();
  fit();
  window.addEventListener("resize", fit);
  var asked = Number(params.get("level") || "");
  if (asked >= 1 && asked <= LEVELS.length) startLevel(asked);
  var api = {
    get rev() {
      return rev;
    },
    get busy() {
      return busy;
    },
    session: () => session,
    status: () => {
      var _a;
      return (_a = session == null ? void 0 : session.status) != null ? _a : "home";
    },
    debugPlay: (ids) => {
      if (!session) return;
      cancelFail();
      for (const id of ids) session.tap(id);
      renderBoard(false);
    }
  };
  window.__GAME__ = api;
})();
