// Draw the editorial illustrations from vector paths and the project's Lucide icon set.
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import * as icons from "lucide-react";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import sharp from "sharp";
import { guides } from "../lib/guides.ts";

const palette = [
  ["#ffe3bc","#ff692e","#f6b820","#7ebd92"],
  ["#c9e8de","#158878","#ffb943","#f58054"],
  ["#e3dafa","#9272db","#ff7c45","#f7ce59"],
  ["#ffd9ce","#ed614b","#ffca51","#79afca"],
  ["#d2e8fd","#538cd8","#f67637","#aad8c5"],
  ["#fbebaa","#ec832e","#85b7a6","#c5b2ed"],
  ["#e1ebc4","#8bb45a","#fd9e4e","#5a9bab"],
  ["#ffdbe8","#ee7594","#e3b436","#9980d8"],
  ["#c9e5eb","#58acbd","#fca443","#b2cf68"]
];
const ink="#20212b", paper="#fffaf0";
function illustration({scene,subject,detail}, index) {
  const [base, paint, pop, second] = palette[index%palette.length];
  const path=(d,fill="none",stroke=ink,w=8)=>'<path d="'+d+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="'+w+'"/>';
  const box=(x,y,w,h,r,c,s=8)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+c+'" rx="'+r+'" stroke="'+ink+'" stroke-width="'+s+'"/>';
  const dot=(x,y,r,c,s=8)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'" stroke="'+ink+'" stroke-width="'+s+'"/>';
  const group=(transform,body)=>'<g transform="'+transform+'">'+body+'</g>';
  const turn=(x,y,angle,body)=>group('translate('+x+' '+y+') rotate('+angle+')',body);
  const icon=(key,x,y,size,weight=1.55)=>group('translate('+(x-size/2)+' '+(y-size/2)+')',
    renderToStaticMarkup(createElement(icons[key],{color:ink,size,strokeWidth:weight})));
  const stamp=(x,y,size=87,bg=pop)=>dot(x+7,y+10,size,ink)+dot(x,y,size,bg)+icon(detail,x,y,size*1.2,1.9);
  const star=(x,y,s,color=paper)=>group('translate('+x+' '+y+') scale('+s+')',path("M0 -46 Q3 -4 44 0 Q3 4 0 46 Q-3 4 -44 0 Q-3 -4 0 -46Z",color));
  const stripes=(x,y,widths)=>widths.map((w,i)=>path('M'+x+' '+(y+i*34)+'h'+w,"none",ink,10)).join('');
  const dots=(x,y,w,h)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="url(#dots)"/>';
  const bubble=(x,y,angle,c,name,mirror=false)=>turn(x,y,angle,
    group(mirror?'scale(-1 1)':'translate(0 0)',path('M-156 -137H156Q202 -137 202 -91V91Q202 137 156 137H-48L-137 203L-128 137H-156Q-202 137 -202 91V-91Q-202 -137 -156 -137Z',c))+icon(name,0,0,183));
  const lines=(x,y,angle)=> turn(x,y,angle,path('M0 -65l60 -27M12 -8h78M0 48l60 34',"none",ink,12));
  const circle=dot(600,318,248,paint)+dot(600,318,220,paper,6);
  const scenes={
    garden:()=>dot(823,176,100,pop)+dots(748,102,145,145)+path("M-14 421Q230 265 541 461Q844 248 1214 399V650H-14Z",second)+
      path("M-10 460Q290 382 698 493Q964 335 1214 511V650H-10Z",paint)+
      path("M-10 591 Q365 394 747 505T1220 528V661H-10Z",paper)+
      path("M115 617Q348 493 567 505M322 644Q470 535 591 522M855 638Q768 559 676 533M1137 633Q900 531 700 516")+
      dot(586,265,194,ink)+dot(575,252,194,paper)+icon(subject,575,252,247,1.35)+stamp(795,364,78)+star(300,162,1.1)+lines(331,256,173),
    cards:()=>turn(410,306,-14,box(-183,-188,366,376,32,second)+dot(-102,-102,34,paper)+stripes(-145,0,[231,196,129]))+
      turn(790,307,14,box(-183,-188,366,376,32,pop)+stripes(-85,-126,[208,194,163]))+
      turn(588,310,-4,box(-190,-204,408,444,36,ink)+box(-205,-220,408,444,36,paper)+box(-169,-182,336,257,21,paint,6)+
      icon(subject,0,-55,192)+stripes(-140,129,[243,169]))+stamp(829,418,93)+lines(977,187,-18)+star(204,367,0.84),
    rays:()=>Array.from({length:14},(_,i)=>turn(565,321,i*360/14,path("M0 0L1000 -95L1000 105Z",paper,"none"))).join('')+
      dot(576,317,222,ink)+dot(561,302,222,paint)+dot(561,302,196,paper,6)+
      turn(561,302,-13,icon(subject,0,0,278,1.4))+stamp(801,426,104)+lines(820,187,-20)+star(283,424,1.25,pop)+star(310,143,.73,second),
    notes:()=>turn(607,319,9,box(-244,-213,492,418,24,second))+
      turn(571,310,-6,box(-238,-215,506,460,28,ink)+box(-252,-230,506,460,28,paper)+
      box(-252,-230,88,460,22,paint)+Array.from({length:6},(_,j)=>path('M-283 '+(-170+j*69)+'h65',"none",ink,14)).join('')+
      path("M91 -232h91v103l-45 -27 -46 27Z",pop)+icon(subject,27,-18,213,1.5)+stripes(-95,127,[249,173]))+
      stamp(858,393,99,pop)+lines(936,223,-30)+star(216,428,1.1),
    chart:()=>turn(584,316,-4,box(-290,-183,622,405,31,ink)+box(-305,-200,622,405,31,paper)+
      path("M-252 153H262M-252 -144V153")+[65,112,87,176,218].map((n,i)=>box(-211+i*91,148-n,52,n,6,i%2?pop:paint,6)).join("")+
      path("M-186 33L-94 -23L-3 -2L91 -89L187 -137M136 -144L189 -138L172 -90","none",ink,10))+
      dot(334,188,116,ink)+dot(327,179,116,paint)+icon(subject,327,179,154)+stamp(918,413,90)+star(985,166,.94),
    seal:()=>path("M479 389L344 588L454 562L488 629L589 431Z",pop)+path("M728 372L866 590L759 565L718 627L620 440Z",second)+
      turn(585,267,0,path(Array.from({length:40},(_,j)=>{const a=j*Math.PI/20,r=j%2?209:235;return(j?"L":"M")+r*Math.cos(a)+" "+r*Math.sin(a)}).join("")+"Z",paint)+
      dot(0,0,179,paper)+icon(subject,0,0,226))+stamp(818,365,87)+lines(878,222,-22)+star(290,231,1.23),
    window:()=>turn(590,303,-4,box(-310,-193,652,420,30,ink)+box(-324,-209,652,420,30,paper)+
      path("M-323 -128H326")+[-272,-224,-176].map((x,i)=>dot(x,-169,13,[paint,pop,second][i],5)).join("")+
      path("M-81 -169H247","none",ink,9)+box(-280,-88,230,250,16,paint,6)+icon(subject,-165,35,172)+
      stripes(1,-41,[239,194,219,143])+box(-2,96,146,42,21,second,6))+
      stamp(897,438,99)+lines(973,205,12)+star(179,340,1.13),
    orbit:()=>turn(608,321,-18,'<ellipse rx="422" ry="155" fill="none" stroke="'+ink+'" stroke-width="8"/>'+
      '<ellipse rx="361" ry="116" fill="none" stroke="'+ink+'" stroke-width="6" stroke-dasharray="12 16"/>')+
      circle+icon(subject,600,318,261,1.35)+dot(236,495,47,second)+dot(964,142,39,pop)+
      stamp(856,399,92)+star(315,167,1.15)+star(991,502,.74),
    chat:()=>bubble(752,243,9,second,detail,true)+bubble(434,333,-8,paper,subject)+
      turn(781,462,5,box(-135,-60,270,120,60,pop)+[-60,0,60].map(x=>dot(x,0,14,ink)).join(''))+lines(961,268,16)+star(292,127,1.05),
    map:()=>path("M166 153L448 75L735 154L1026 76L1053 468L762 554L475 470L191 553Z",paper)+
      path("M448 75L735 154L762 554L475 470Z",second)+
      '<path d="M249 454C571 390 259 169 638 251S914 488 967 163" fill="none" stroke="'+ink+'" stroke-dasharray="14 19" stroke-width="10"/>'+
      dot(260,451,23,pop)+dot(966,163,24,paint)+dot(571,301,176,ink)+dot(561,289,176,paint)+icon(subject,561,289,225)+
      stamp(846,387,91)+star(330,174,.93)
  };
  return '<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630" stroke-linecap="round" stroke-linejoin="round">'+
    '<defs><pattern id="dots" patternUnits="userSpaceOnUse" width="16" height="16"><circle cx="6" cy="6" r="2.7" fill="'+ink+'" opacity=".32"/></pattern></defs>'+
    box(0,0,1200,630,0,base,0)+dot(0,0,243,paint,0)+dot(1200,630,273,second,0)+dots(32,38,177,157)+dots(999,432,168,162)+
    scenes[scene]()+'</svg>';
}

const art = JSON.parse(await readFile("lib/artwork.json","utf8"));
await mkdir("public/guides",{recursive:true});
const artOrder = Object.keys(art);
for (const guide of guides) {
  const svg = illustration(art[guide.slug],artOrder.indexOf(guide.slug));
  const image = sharp(Buffer.from(svg));
  const dest = "public/guides/"+guide.slug;
  await image.clone().png({palette:true,compressionLevel:9}).toFile(dest+".png");
  await image.resize(480).webp({quality:88}).toFile(dest+".webp");
}
const rows = ["# GrowMySub blog keyword map", "", "Each row maps an editorial target to a local guide and its related articles. These topics have no measured search volume or ranking attached.", "",
  "| Primary query | Guide | Featured art | Internal links |","| --- | --- | --- | --- |"];
for (const g of guides) {
  const links = [...g.sections.flatMap(s=>s.link?[s.link.slug]:[]), ...g.related];
  rows.push("| "+g.keyword+" | ["+g.title+"](http://127.0.0.1:3210/blog/"+g.slug+") | [PNG](../public/guides/"+g.slug+".png) | "+links.join(", ")+" |");
}
await writeFile("docs/keywords.md", rows.join("\n")+"\n");
console.log("Illustrated "+guides.length+" guides and wrote docs/keywords.md");
