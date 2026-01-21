const map = L.map('map').setView([20, 0], 2);

// Тайлы OpenStreetMap
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
  maxZoom: 19,
  minZoom: 2,
  noWrap: true
}).addTo(map);

// Точки с НЕСКОЛЬКИМИ картинками
const points = [
  {
    lat: 48.86390044079469, 
    lng: 2.292628205572375,
    title: 'Эйфелева башня',
    images: [
      'p1.jpeg',
      'p4.jpeg',
      'p5.jpeg',

    ]
  },
  {
    lat: 48.86761160993348, 
    lng: 2.783625183632061,
    title: 'Диснейленд',
    images: [
      'p6.jpeg',
      'p7.jpeg',
      'p8.jpeg',
    ]
  },
  {
    lat: 27.968043660268968,
    lng:  34.41653097444158,
    title: 'Tui Fun&Sun Albatros Palace',
    images: [
      'p9.jpeg',
      'p10.jpeg',
      'p11.jpeg',
      'p12.jpeg',
      'p13.jpeg'
    ]
  },
  {
    lat: 51.04737306037934,
    lng:  13.738930049994424,
    title: 'Дрезден',
    images: [
      'p16.jpeg'
    ]
  },
  {
    lat: 45.472957419102315,
    lng:  9.190467009097228,
    title: 'Миланский собор',
    images: [
      'p17.jpeg'
    ]
  },
  {
    lat: 46.002683262755255,
    lng:  9.236477303908915,
    title: 'Комо',
    images: [
      'p18.jpeg',
      'p19.jpeg',
    ]
  },
  {
    lat: 48.88708940747835,
    lng:  2.339090978861131,
    title: 'Монмартр',
    images: [
      'p20.jpeg',
      'p21.jpeg'
    ]
  },
  {
    lat: 50.13038084616603,
    lng:  14.373546689772667,
    title: 'Чешский университет естественных наук',
    images: [
      'p22.jpeg'
    ]
  },
  {
    lat: 50.097043418852564,
    lng:  14.4050497118245,
    title: 'Пражский Град',
    images: [
      'p14.jpeg',
      'p15.jpeg'
    ]
  },
  {
    lat: 46.94465076312804,
    lng: 7.438410535924344,
    title: 'Швейцария',
    images: [
      'p23.jpeg'
    ]
  },
  {
    lat: 51.109154631561665, 
    lng: 71.39540503956142,
    title: 'Барыс арена',
    images: [
      'p2.jpeg',
      'p3.jpeg',
      'p24.jpeg',
      'p31.jpeg'
    ]
  },
  {
    lat: 49.80282558180244,
    lng:   73.08621840031498,
    title: 'Inter Food',
    images: [
      'p25.jpeg',
      'p26.jpeg',
      'p27.jpeg',
    ]
  },
  {
    lat: 51.089256178536274,  
    lng: 71.40719195183051,
    title: 'MEGA Silk Way',
    images: [
      'p28.jpeg',
      'p29.jpeg',
      'p30.jpeg',
    ]
  },
  {
    lat: 49.80144475970741,
    lng: 73.08455062218542,
    title: 'Акжолтай',
    images: [
      'p32.jpeg',
      'p33.jpeg',
    ]
  },
  {
    lat: 49.80127093061833,
    lng:  73.07670367324074,
    title: 'Парк',
    images: [
      'p34.jpeg',
      'p35.jpeg'
    ]
  },
  {
    lat: 49.81082661324277,
    lng: 73.09381852139684,
    title: 'Столики',
    images: [
      'p36.jpeg'
    ]
  },
  {
    lat: 49.82156481943372, 
    lng: 73.10174119015066,
    title: 'Лицейцик',
    images: [
      'p37.jpeg',
      'p38.jpeg',
      'p39.jpeg',
      'p40.jpeg',
      'p41.jpeg',
      'p42.jpeg',
      'p43.jpeg',
      'p44.jpeg',
      'p45.jpeg',
      'p46.jpeg',
      'p47.jpeg',
      'p48.jpeg',
      'p49.jpeg',
    ]
  },
  {
    lat: 49.81420134842155, 
    lng: 73.09368324848442,
    title: 'Театр',
    images: [
      'p50.jpeg',
      'p51.jpeg',
    ]
  },
];

// Храним текущий индекс картинки для каждого маркера
const imageIndexes = {};

// Создаём маркеры
points.forEach((p, i) => {
  imageIndexes[i] = 0;

  const popupHtml = `
    <h3>${p.title}</h3>
    <img id="img-${i}" src="${p.images[0]}" width="155"  height = "185"><br>
    <button onclick="prevImg(${i})">◀</button>
    <button onclick="nextImg(${i})">▶</button>
  `;

  L.marker([p.lat, p.lng])
    .addTo(map)
    .bindPopup(popupHtml);
});

// Функции переключения картинок
function prevImg(i) {
  imageIndexes[i] =
    (imageIndexes[i] - 1 + points[i].images.length) %
    points[i].images.length;

  document.getElementById(`img-${i}`).src =
    points[i].images[imageIndexes[i]];
}

function nextImg(i) {
  imageIndexes[i] =
    (imageIndexes[i] + 1) %
    points[i].images.length;

  document.getElementById(`img-${i}`).src =
    points[i].images[imageIndexes[i]];
}