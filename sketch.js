// digits of pi (repeating if needed)
let pi =
"3141592653589793238462643383279502884197169399375105820974944592";

let wordsByLength = {};
let spans = [];

function setupDictionary() {

wordsByLength[1] = ["I","a"];

wordsByLength[2] = [
"to","we","go","in","it","by","on","up","no","so","if","do","be","me","us"
];

wordsByLength[3] = [
"sky","sun","sea","map","box","dog","cat","ice","fog","day","red","key",
"log","dot","art","net","row","way","owl","ink","ash","ant","oak"
];

wordsByLength[4] = [
"door","wind","tree","rock","dust","time","path","seed","fire","snow",
"wave","sand","leaf","road","hill","lake","star","bird","song","code",
"data","grid","line","mark","form"
];

wordsByLength[5] = [
"stone","river","light","sound","field","plant","earth","water","metal",
"cloud","grass","flame","shape","trace","space","drift","frame","dream",
"power","logic","noise","image"
];

wordsByLength[6] = [
"shadow","garden","silver","golden","signal","memory","circle","square",
"spiral","figure","system","object","planet","branch","flower","stream",
"forest","island","border","motion","vector","random"
];

wordsByLength[7] = [
"machine","network","process","pattern","surface","gravity","silence",
"history","control","texture","diagram","circuit","organic","digital",
"entropy","context","factory","archive"
];

wordsByLength[8] = [
"language","operator","painting","thinking","dynamics","feedback",
"material","geometry","presence","observer","artifact","equation",
"particle","database","electric","function"
];

wordsByLength[9] = [
"algorithm","structure","attention","mechanism","knowledge",
"interface","landscape","formation","evolution","radiation",
"precision","framework","recursion","frequency"
];

}

function setup() {

  noCanvas();
  setupDictionary();

  let container = createDiv("");
  container.style("font-family", "Courier New, monospace");
  container.style("font-size", "22px");
  container.style("max-width", "900px");
  container.style("margin", "60px auto");

  // fill page with digits of pi
  for (let i = 0; i < 2000; i++) {

    let digit = pi[i % pi.length];

    let span = createSpan(digit + " ");
    span.parent(container);

    spans.push(span);
  }
}

function draw() {

  // every few frames replace a random digit
  if (frameCount % 12 === 0) {

    let i = floor(random(spans.length));

    let content = spans[i].html().trim();
    let digit = int(content);

    if (!isNaN(digit) && wordsByLength[digit]) {

      let wordList = wordsByLength[digit];
      let word = random(wordList);

      spans[i].html(word + " ");
    }
  }
}